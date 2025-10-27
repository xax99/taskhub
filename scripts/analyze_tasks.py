# analyze_tasks.py
import requests
from datetime import datetime,timezone
from dotenv import load_dotenv
import os


load_dotenv()

API_URL = os.getenv("BACKEND_API")

def main():
    try:
        # Obtener la lista y lanzar excepciones si hay error
        response = requests.get(API_URL, timeout=5)
        response.raise_for_status() 

        data = response.json()
        tasks = data.get("data", [])
        print(f"Tareas Totales: {len(tasks)}")

        # Filtrar solo las tareas que tienen due y que estén en el futuro
        futureTasks = [
            t for t in tasks
            if t.get("due") and datetime.fromisoformat(t["due"]) > datetime.now(timezone.utc)
        ]


        if futureTasks:
            # Ordenar por due más cercano
            next_due_task = min(futureTasks, key=lambda t: datetime.fromisoformat(t["due"]))
            next_due_str = datetime.fromisoformat(next_due_task["due"]).strftime("%Y-%m-%d %H:%M:%S")
            print(f"Próximo vencimiento: {next_due_str} , tarea: {next_due_task['title']}")
        else:
            # Si no hay dues, imprimir que no hay
            print("Sin fechas programadas")

    except requests.RequestException as e:
        print(f"Error de red: {e}")
    except ValueError as e:
        print(f"Error procesando JSON o fechas: {e}")

if __name__ == "__main__":
    main()