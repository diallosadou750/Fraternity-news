"""AI helpers using Emergent LLM Key (Claude Sonnet + Nano Banana)."""
import os
import uuid
import base64
import logging

logger = logging.getLogger(__name__)


async def generate_article_draft(prompt: str, language: str = "fr") -> str:
    """Generate a full Markdown article draft from a short brief."""
    from emergentintegrations.llm.chat import LlmChat, UserMessage

    api_key = os.environ["EMERGENT_LLM_KEY"]
    system = (
        "Tu es un journaliste professionnel travaillant pour Radio Fraternité FM Mamou "
        "(94.9 MHz, Moyenne-Guinée). Tu rédiges des articles en français, style presse locale, "
        "ton neutre et informatif, 300-500 mots. Format Markdown avec ## sections et listes à puces. "
        "Ne jamais inventer de chiffres précis non fournis — utilise des formulations comme "
        "'selon les sources locales' si besoin."
    )
    chat = LlmChat(api_key=api_key, session_id=str(uuid.uuid4()), system_message=system).with_model(
        "anthropic", "claude-sonnet-4-5-20250929"
    )
    msg = UserMessage(
        text=f"Rédige un article complet en Markdown à partir de ce brief :\n\n{prompt}\n\n"
        "Structure : titre H1 en première ligne, un chapeau de 2 lignes, puis le corps de l'article avec ## sections."
    )
    response = await chat.send_message(msg)
    return response


async def summarize_article(body: str) -> str:
    """Return a 2-3 sentence French summary."""
    from emergentintegrations.llm.chat import LlmChat, UserMessage

    api_key = os.environ["EMERGENT_LLM_KEY"]
    chat = LlmChat(
        api_key=api_key,
        session_id=str(uuid.uuid4()),
        system_message="Tu résumes des articles de presse en français, en 2 à 3 phrases maximum, sans faire de liste.",
    ).with_model("anthropic", "claude-sonnet-4-5-20250929")
    response = await chat.send_message(UserMessage(text=f"Résume ce texte :\n\n{body[:4000]}"))
    return response


async def generate_illustration(prompt: str) -> bytes:
    """Generate an image using Gemini Nano Banana, returns bytes (png)."""
    from emergentintegrations.llm.chat import LlmChat, UserMessage

    api_key = os.environ["EMERGENT_LLM_KEY"]
    chat = LlmChat(
        api_key=api_key,
        session_id=str(uuid.uuid4()),
        system_message="You generate images.",
    ).with_model("gemini", "gemini-2.5-flash-image-preview")
    msg = UserMessage(
        text=f"Generate a news photography-style illustration for a West African (Guinea, Mamou) context: {prompt}. Realistic, documentary style."
    )
    response = await chat.send_message(msg)
    # response is expected to be a dict-like or contain image bytes
    if isinstance(response, dict) and "images" in response and response["images"]:
        img_b64 = response["images"][0]
        return base64.b64decode(img_b64)
    raise RuntimeError("Pas d'image retournée")
