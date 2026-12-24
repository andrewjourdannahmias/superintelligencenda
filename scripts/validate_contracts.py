"""Check the structure of all 50 generated state agreements in a TXT bundle."""
import argparse
from pathlib import Path
import re
import sys

STATES = dict(item.split(":") for item in (
    "AL:Alabama|AK:Alaska|AZ:Arizona|AR:Arkansas|CA:California|CO:Colorado|"
    "CT:Connecticut|DE:Delaware|FL:Florida|GA:Georgia|HI:Hawaii|ID:Idaho|"
    "IL:Illinois|IN:Indiana|IA:Iowa|KS:Kansas|KY:Kentucky|LA:Louisiana|"
    "ME:Maine|MD:Maryland|MA:Massachusetts|MI:Michigan|MN:Minnesota|MS:Mississippi|"
    "MO:Missouri|MT:Montana|NE:Nebraska|NV:Nevada|NH:New Hampshire|NJ:New Jersey|"
    "NM:New Mexico|NY:New York|NC:North Carolina|ND:North Dakota|OH:Ohio|"
    "OK:Oklahoma|OR:Oregon|PA:Pennsylvania|RI:Rhode Island|SC:South Carolina|"
    "SD:South Dakota|TN:Tennessee|TX:Texas|UT:Utah|VT:Vermont|VA:Virginia|"
    "WA:Washington|WV:West Virginia|WI:Wisconsin|WY:Wyoming"
).split("|"))
TITLE = re.compile(r"^ *STATE OF (.+?) \(([A-Z]{2})\) STANDALONE SUPERINTELLIGENCE NDA & IP AGREEMENT *$", re.M)
ARTICLES = "I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII".split()


def validate(text):
    titles = list(TITLE.finditer(text))
    errors = []
    if len(titles) != 50:
        errors.append("Expected exactly 50 state documents")
    for i, (title, code) in enumerate(zip(titles, STATES)):
        end = titles[i+1].start() if i+1 < len(titles) else len(text)
        body = text[title.end():end]
        if title.groups() != (STATES[code].upper(), code):
            errors.append(f"{code}: incorrect state or order")
        if re.findall(r"^Instrument: (.*)$", body, re.M) != ["SNDA-STATE-" + code]:
            errors.append(f"{code}: incorrect instrument")
        if re.findall(r"^([IVX]+)\. .+$", body, re.M) != ARTICLES:
            errors.append(f"{code}: check articles I–XVIII")
        for field in ("UNSIGNED TEMPLATE — MUTUAL EXECUTION REQUIRED", "Disclosing Party:",
                      "Receiving Party:", "Contact:", "Domicile:", "Brand:", "DTSA notice",
                      "Disclosing Party signature:", "Receiving Party signature:",
                      "EXHIBIT A", "EXHIBIT B", STATES[code]+" | ", "H. Deletion certificate"):
            if field not in body:
                errors.append(f"{code}: missing {field}")
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("bundle", nargs="?", type=Path, help="UTF-8 TXT file, default stdin")
    args = parser.parse_args()
    try:
        text = args.bundle.read_text(encoding="utf-8") if args.bundle else sys.stdin.read()
    except (OSError, UnicodeError):
        print("Cannot read UTF-8 bundle.", file=sys.stderr)
        return 2
    errors = validate(text)
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print("All 50 state agreement structures passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
