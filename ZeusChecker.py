
import subprocess
from pathlib import Path

PROJECT = Path(__file__).parent / "ZeusProject"

FILES = ["Lancher.py", "build.bat"]

def main():
    print("====== ZEUS PROJECT CHECKER ======")

    for name in FILES:
        file = PROJECT / name

        if not file.exists():
            print(f"[MISSING] {name}")
            continue

        if file.stat().st_size == 0:
            print(f"[EMPTY] {name}")
            continue

        print(f"[FOUND] {name}")

        if name.endswith(".py"):
            result = subprocess.run(
                ["python", "-m", "py_compile", str(file)],
                capture_output=True,
                text=True
            )

            if result.returncode == 0:
                print("[OK] Python syntax is valid")
            else:
                print("[ERROR] Python syntax problem")
                print(result.stderr)

        elif name.endswith(".bat"):
            print("[INFO] Batch file exists and is not empty.")
            print("[INFO] Not executed automatically for safety.")

    print("====== CHECK COMPLETE ======")

if __name__ == "__main__":
    main()
