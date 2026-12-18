import subprocess

# Le script lit lui-même la modification en cours
diff = subprocess.run(["git", "diff"], capture_output=True, text=True).stdout

# Chaque agent rend une liste de phrases, et rien d'autre
LIST = {"type": "array", "items": {"type": "string"}}

# Trois relecteurs en lecture seule, chacun avec son rôle et sa consigne
reviewers = [
    ("Risques", "Liste les risques concrets de cette modification."),
    ("Cas à tester", "Liste les cas à tester pour cette modification."),
    ("Aide", "Propose le paragraphe HTML à ajouter à aide.html."),
]

results = await parallel(reviewers, lambda r: agent(
    f"{r[1]} Ne modifie aucun fichier.\n\n{diff}",
    schema=LIST, role=r[0], type_name="research",
))

# Les trois réponses, réunies dans un seul rapport
for (role, _), items in zip(reviewers, results):
    print(f"## {role}")
    for item in items:
        print(f"- {item}")
