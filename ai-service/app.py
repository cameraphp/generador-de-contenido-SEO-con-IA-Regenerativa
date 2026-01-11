import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv
import requests

load_dotenv()

app = FastAPI()

class GenerateRequest(BaseModel):
    topic: str
    keywords: list[str]

@app.get("/")
def read_root():
    return {"status": "ok", "service": "SEO Content Generator AI Service"}

@app.post("/generate")
def generate_content(req: GenerateRequest):
    api_key = os.getenv("DEEPSEEK_API_KEY")
    
    # Mock mode if no API key is present
    if not api_key:
        print("Using MOCK mode (No API Key found)")
        return {
            "title": f"Guía Definitiva sobre {req.topic}",
            "intro": f"En el mundo actual, {req.topic} se ha convertido en un tema crucial. Este artículo explora cómo {', '.join(req.keywords)} juegan un papel fundamental.",
            "points": [
                f"La importancia de {req.keywords[0] if req.keywords else 'este tema'} en la estrategia actual.",
                f"Beneficios clave de implementar {req.topic}.",
                f"Cómo optimizar el uso de {req.keywords[1] if len(req.keywords) > 1 else 'estas herramientas'}."
            ],
            "conclusion": f"En conclusión, dominar {req.topic} es esencial. ¡Empieza hoy mismo a aplicar estos conceptos!"
        }

    # DeepSeek API Implementation
    url = "https://api.deepseek.com/chat/completions"
    
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}"
    }

    prompt = f"""
    Act as an SEO expert. Write an article about '{req.topic}'.
    Keywords to include: {', '.join(req.keywords)}.
    Structure:
    1. Optimized Title
    2. Engaging Introduction
    3. 3 Key Points
    4. Conclusion with CTA.
    
    IMPORTANT: You must return the result as a raw JSON object (not markdown, no code blocks) with the following structure:
    {{
        "title": "Title here",
        "intro": "Intro here",
        "points": ["Point 1", "Point 2", "Point 3"],
        "conclusion": "Conclusion here"
    }}
    """

    data = {
        "model": "deepseek-chat",
        "messages": [
            {"role": "system", "content": "You are a helpful assistant that outputs only valid JSON."},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.7
    }

    try:
        print(f"Sending request to DeepSeek for topic: {req.topic}")
        response = requests.post(url, headers=headers, json=data)
        response.raise_for_status()
        
        result_json = response.json()
        content_str = result_json['choices'][0]['message']['content']
        
        # Clean up potential markdown formatting (```json ... ```)
        import json
        if content_str.startswith("```json"):
            content_str = content_str.replace("```json", "").replace("```", "")
        elif content_str.startswith("```"):
             content_str = content_str.replace("```", "")
             
        parsed_content = json.loads(content_str.strip())
        return parsed_content

    except Exception as e:
        print(f"Error calling DeepSeek API: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print(f"API Response: {e.response.text}")
            
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
