
import os
import json
import zlib
import struct
from pathlib import Path

FILES = {
    "MicrosoftGame.Config": "Xbox configuration",
    "Bink2Scarlett.dll": "Xbox Bink video library",
    "XCurl.dll": "Xbox networking library",
    "XboxBvhBuilder.dll": "Xbox BVH builder",
    "amd_fidelityfx_loader_xbox.dll": "AMD FidelityFX",
    "Catalog000.bin": "Package catalog",
    "Update.alignmentchunk": "Update alignment data"
}

MAGIC = {
    b"9FPR": "RPF9",
    b"TTPF": "TTPF texture",
    b"PSIN": "PSIN data",
    b"ADAT": "AWC audio data"
}

def inspect_file(path, output):
    result = {
        "file": str(path),
        "size": path.stat().st_size,
        "type": "Unknown",
        "status": "Inspected"
    }

    try:
        with open(path, "rb") as f:
            header = f.read(64)

        result["type"] = FILES.get(
            path.name,
            next(
                (name for magic, name in MAGIC.items()
                 if header.startswith(magic)),
                "Unknown"
            )
        )

        if path.suffix.lower() in (".dll", ".exe"):
            result["status"] = "Detected - not executed"
            print(f"[BINARY] {path.name}: {result['type']}")

        elif path.name in FILES:
            print(f"[PACKAGE] {path.name}: {result['type']}")

        elif header.startswith(b"9FPR"):
            print(f"[RPF9] Found archive: {path.name}")
            result["status"] = "RPF9 detected"

        else:
            print(f"[FILE] {path.name}: {result['type']}")

    except OSError as error:
        result["status"] = f"Error: {error}"

    return result


def main():
    print("=" * 45)
    print(" RPF9 + XBOX MINECRAFT EXTRACTOR")
    print("=" * 45)

    source = input("\nEnter the file or folder path: ").strip()
    source = Path(source.strip('"')).expanduser()

    if not source.exists():
        print("Input path does not exist!")
        return

    folder_name = input(
        "\nWhat should the output folder be named? "
    ).strip()

    if not folder_name:
        folder_name = "Minecraft_Extracted"

    output = Path.cwd() / folder_name
    output.mkdir(parents=True, exist_ok=True)

    if source.is_file():
        files = [source]
    else:
        files = [p for p in source.rglob("*") if p.is_file()]

    print(f"\nFound {len(files)} files.\n")

    results = []

    for index, file in enumerate(files, 1):
        print(f"[{index}/{len(files)}]", end=" ")
        results.append(inspect_file(file, output))

    report = output / "scan_report.json"
    report.write_text(
        json.dumps(results, indent=4),
        encoding="utf-8"
    )

    print("\n" + "=" * 45)
    print("SCAN COMPLETE")
    print("=" * 45)
    print("Files scanned:", len(files))
    print("Output folder:", output.resolve())
    print("Report:", report.resolve())
    print("\nDLL and EXE files are identified but not launched.")
    print("Full Xbox package and RPF9 decoding requires")
    print("additional format-specific parsers.")


if __name__ == "__main__":
    main()
