
import os
import sys
from pathlib import Path

from groq import Groq


def load_environment() -> None:
    env_path = Path(__file__).resolve().parent / ".env"
    if not env_path.exists():
        return

    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue

        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


load_environment()

output_file = "models_list.txt"
with open(output_file, "w") as f:
    f.write("Script started\n")
    try:
        groq_api_key = os.getenv("GROQ_API_KEY", "").strip()
        if not groq_api_key:
            raise RuntimeError("GROQ_API_KEY is not set. Add it to your environment before running this script.")

        client = Groq(api_key=groq_api_key)
        f.write("Configured Groq API Key\n")

        f.write("--- Groq Model Listing ---\n")
        models = client.models.list()
        f.write(f"Found {len(models)} models\n")
        for m in models:
            f.write(f"Model: {m.id}\n")
        f.write("--- End Groq Model Listing ---\n")

    except Exception as e:
        f.write(f"Error accessing models: {e}\n")
        import traceback
        traceback.print_exc(file=f)

    f.write("Script finished\n")
