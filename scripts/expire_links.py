"""Remove link rows whose <!-- expires:YYYY-MM-DD --> date has arrived (Toronto time)."""
import re, sys, datetime, zoneinfo
today = datetime.datetime.now(zoneinfo.ZoneInfo("America/Toronto")).date()
p = "index.html"
s = open(p, encoding="utf-8").read()
pat = re.compile(r"[ \t]*<!-- expires:(\d{4}-\d{2}-\d{2}) -->.*?<!-- /expires -->[ \t]*\n", re.S)
def drop(m):
    return "" if datetime.date.fromisoformat(m.group(1)) <= today else m.group(0)
out = pat.sub(drop, s)
if out == s:
    print("nothing expired"); sys.exit(0)
n = iter(range(1000))
out = re.sub(r'<li class="row" data-reveal style="--i:\d+">', lambda m: f'<li class="row" data-reveal style="--i:{next(n)}">', out)
open(p, "w", encoding="utf-8").write(out)
print("removed expired rows")
