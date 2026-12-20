diff --git a/root/cyber-lab/README.md b/root/cyber-lab/README.md
index 0000000..0000000 100644
--- a/root/cyber-lab/README.md
+++ b/root/cyber-lab/README.md
@@ -1,31 +1,31 @@
 # Safe Cybersecurity Lab
 
 This project contains defensive examples and non-destructive authorized-testing examples. It is intended for a local, isolated environment.
 
 Open `index.html` in a browser for a standalone educational guide to cybersecurity ethics, black-hat activity, and grey-hat boundaries. The page uses local HTML, CSS, and JavaScript only and makes no network requests.
 
 Rules:
 - Only probe `127.0.0.0/8` unless an additional lab CIDR is explicitly supplied.
 - Never use these examples against a system you do not own or have written authorization to test.
 - Do not add credential collection, persistence, stealth, malware, or destructive actions.
 
 Run the local target:
 ```bash
 python3 lab_server.py
 ```
 
 Run the authorized TCP probe:
 ```bash
 python3 scoped_probe.py 127.0.0.1 8080
 ```
 
 Run the defensive log monitor:
 ```bash
 python3 defensive_monitor.py lab_events.log
 ```
 
 Run tests:
 ```bash
 python3 -m unittest discover -s tests
 ```