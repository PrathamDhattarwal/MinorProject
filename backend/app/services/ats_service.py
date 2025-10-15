# app/services/ats_service.py
import os
import asyncio
from typing import List, Dict
from PyPDF2 import PdfReader
from docx import Document
import re

def _read_pdf_text(path: str) -> str:
    text = []
    with open(path, "rb") as f:
        reader = PdfReader(f)
        for page in reader.pages:
            txt = page.extract_text() or ""
            text.append(txt)
    return "\n".join(text)

def _read_docx_text(path: str) -> str:
    doc = Document(path)
    paragraphs = [p.text for p in doc.paragraphs]
    return "\n".join(paragraphs)

def _normalize_text(s: str) -> str:
    s = s.lower()
    s = re.sub(r"[^\w\s]", " ", s)
    return s

async def parse_resume_text(path: str) -> str:
    # blocking file IO -> run in thread
    def _sync_parse():
        if path.lower().endswith(".pdf"):
            return _read_pdf_text(path)
        if path.lower().endswith(".docx"):
            return _read_docx_text(path)
        # fallback: read raw bytes as text
        try:
            with open(path, "r", encoding="utf-8", errors="ignore") as f:
                return f.read()
        except Exception:
            return ""
    return await asyncio.to_thread(_sync_parse)

async def parse_resume_and_score(path: str, job_skills: List[str]) -> Dict:
    """
    returns:
      {
        "score": int (0-100),
        "matched": [...],
        "missing": [...],
        "text_snippet": "..." (short)
      }
    """
    text = await parse_resume_text(path)
    norm = _normalize_text(text)
    tokens = set(norm.split())
    # normalize skills: split multi-word skills into tokens and check if any token present
    matched = []
    missing = []
    for skill in job_skills:
        skill_norm = _normalize_text(skill).strip()
        if not skill_norm:
            continue
        # consider a skill matched if all tokens of skill shown in resume tokens OR full phrase in text
        skill_tokens = skill_norm.split()
        phrase_present = skill_norm in norm
        tokens_present = all(tok in tokens for tok in skill_tokens)
        if phrase_present or tokens_present:
            matched.append(skill)
        else:
            missing.append(skill)

    score = 0
    if job_skills:
        score = int(round(len(matched) / len(job_skills) * 100))

    snippet = (text[:400] + "...") if len(text) > 400 else text
    return {"score": score, "matched": matched, "missing": missing, "text_snippet": snippet}
