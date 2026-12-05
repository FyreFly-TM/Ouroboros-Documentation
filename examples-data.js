window.OURO_EXAMPLES = {
    "overview/shipping-quote":  {
                                    "title":  "Parcel shipping quote",
                                    "ouro":  "node main\n    baseCents := 450\n    weightKg := 3\n    ratePerKg := 120\n    totalCents := baseCents + weightKg * ratePerKg\n    [\"Quote: \", totalCents, \" cents\\n\"] -\u003c Print\nend\n",
                                    "output":  "Quote: 810 cents\n",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long baseCents = 450;\n    long long weightKg = 3;\n    long long ratePerKg = 120;\n    long long totalCents = baseCents + weightKg * ratePerKg;\n    std::cout \u003c\u003c \"Quote: \" \u003c\u003c totalCents \u003c\u003c \" cents\\n\";\n}\n",
                                    "cs":  "using System;\nlong baseCents = 450;\nlong weightKg = 3;\nlong ratePerKg = 120;\nlong totalCents = baseCents + weightKg * ratePerKg;\nConsole.Write($\"Quote: {totalCents} cents\\n\");\n",
                                    "py":  "base_cents = 450\nweight_kg = 3\nrate_per_kg = 120\ntotal_cents = base_cents + weight_kg * rate_per_kg\nprint(f\"Quote: {total_cents} cents\\n\", end=\"\")\n"
                                },
    "overview/sensor-pipeline":  {
                                     "title":  "Celsius to Kelvin node pipeline",
                                     "ouro":  "node CelsiusToKelvin In[degC] Out[kelvin]\n    kelvin := degC + 273\nend\n\nnode main\n    roomC := 25\n    kelvinOut := roomC -\u003e CelsiusToKelvin\n    [kelvinOut, \"K\\n\"] -\u003c Print\nend\n",
                                     "output":  "298K\n",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\nlong long celsiusToKelvin(long long degC) { return degC + 273; }\nint main() {\n    long long roomC = 25;\n    long long kelvinOut = celsiusToKelvin(roomC);\n    std::cout \u003c\u003c kelvinOut \u003c\u003c \"K\\n\";\n}\n",
                                     "cs":  "using System;\nlong CelsiusToKelvin(long degC) =\u003e degC + 273;\nlong roomC = 25;\nlong kelvinOut = CelsiusToKelvin(roomC);\nConsole.Write($\"{kelvinOut}K\\n\");\n",
                                     "py":  "def celsius_to_kelvin(deg_c):\n    return deg_c + 273\nroom_c = 25\nkelvin_out = celsius_to_kelvin(room_c)\nprint(f\"{kelvin_out}K\\n\", end=\"\")\n"
                                 },
    "quickstart/welcome-banner":  {
                                      "title":  "Minimal first program",
                                      "ouro":  "node main\n    \"Ouroboros ready\\n\" -\u003e Print\nend\n",
                                      "output":  "Ouroboros ready\n",
                                      "exit":  0,
                                      "cpp":  "#include \u003ciostream\u003e\nint main() {\n    std::cout \u003c\u003c \"Ouroboros ready\\n\";\n}\n",
                                      "cs":  "using System;\nConsole.Write(\"Ouroboros ready\\n\");\n",
                                      "py":  "print(\"Ouroboros ready\\n\", end=\"\")\n"
                                  },
    "quickstart/top-level-compose":  {
                                         "title":  "Wire after node main",
                                         "ouro":  "node main Out[banner]\n    banner := \"Build pipeline active\\n\"\nend\n\nmain -\u003e Print\n",
                                         "output":  "Build pipeline active\n",
                                         "exit":  0,
                                         "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nstd::string buildBanner() { return \"Build pipeline active\\n\"; }\nint main() {\n    std::cout \u003c\u003c buildBanner();\n}\n",
                                         "cs":  "using System;\nstring BuildBanner() =\u003e \"Build pipeline active\\n\";\nConsole.Write(BuildBanner());\n",
                                         "py":  "def build_banner():\n    return \"Build pipeline active\\n\"\nprint(build_banner(), end=\"\")\n"
                                     },
    "quickstart/multi-file-nod":  {
                                      "title":  "Sibling .nod module with Import",
                                      "ouro":  "Import \"tax_math.nod\"\nnode main\n    totalWithTax := [1200, 8] -\u003c AddTax\n    [\"Total: \", totalWithTax, \"\\n\"] -\u003c Print\nend\n",
                                      "nod":  {
                                                  "tax_math.nod":  "node AddTax In[subtotal, taxPct] Out[grossCents]\n    grossCents := subtotal + (subtotal * taxPct) / 100\nend\n"
                                              },
                                      "output":  "Total: 1296\n",
                                      "exit":  0,
                                      "cpp":  "// tax_math.hpp\ninline long long addTax(long long subtotal, long long taxPct) {\n    return subtotal + (subtotal * taxPct) / 100;\n}\n// receipt.cpp\n#include \u003ciostream\u003e\nint main() {\n    long long totalWithTax = addTax(1200, 8);\n    std::cout \u003c\u003c \"Total: \" \u003c\u003c totalWithTax \u003c\u003c \"\\n\";\n}\n",
                                      "cs":  "// TaxMath.cs\nstatic class TaxMath {\n    public static long AddTax(long subtotal, long taxPct) =\u003e subtotal + (subtotal * taxPct) / 100;\n}\n// Receipt.cs\nlong totalWithTax = TaxMath.AddTax(1200, 8);\nSystem.Console.Write($\"Total: {totalWithTax}\\n\");\n",
                                      "py":  "# tax_math.py\ndef add_tax(subtotal, tax_pct):\n    return subtotal + (subtotal * tax_pct) // 100\n# receipt.py\ntotal_with_tax = add_tax(1200, 8)\nprint(f\"Total: {total_with_tax}\\n\", end=\"\")\n"
                                  },
    "tokens-kw/node-min":  {
                               "title":  "Minimal node declaration",
                               "ouro":  "node main\n    \"heartbeat\\n\" -\u003e Print\nend\n",
                               "output":  "heartbeat\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c \"heartbeat\\n\"; }\n",
                               "cs":  "System.Console.Write(\"heartbeat\\n\");\n",
                               "py":  "print(\"heartbeat\\n\", end=\"\")\n"
                           },
    "tokens-kw/node-real":  {
                                "title":  "Drone battery clamp node",
                                "ouro":  "node ClampBattery In[chargePct] Out[safePct]\n    safePct := chargePct\n    safePct -[ chargePct \u003e 100 \u003c- 100 | chargePct \u003c 0 \u003c- 0 ]\nend\n\nnode main\n    droneReading := 108\n    clamped := droneReading -\u003e ClampBattery\n    [\"Safe %: \", clamped, \"\\n\"] -\u003c Print\nend\n",
                                "output":  "Safe %: 100\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nlong long clampBattery(long long chargePct) {\n    if (chargePct \u003e 100) return 100;\n    if (chargePct \u003c 0) return 0;\n    return chargePct;\n}\nint main() {\n    long long droneReading = 108;\n    std::cout \u003c\u003c \"Safe %: \" \u003c\u003c clampBattery(droneReading) \u003c\u003c \"\\n\";\n}\n",
                                "cs":  "long ClampBattery(long chargePct) =\u003e chargePct \u003e 100 ? 100 : (chargePct \u003c 0 ? 0 : chargePct);\nlong droneReading = 108;\nSystem.Console.Write($\"Safe %: {ClampBattery(droneReading)}\\n\");\n",
                                "py":  "def clamp_battery(charge_pct):\n    if charge_pct \u003e 100:\n        return 100\n    if charge_pct \u003c 0:\n        return 0\n    return charge_pct\ndrone_reading = 108\nprint(f\"Safe %: {clamp_battery(drone_reading)}\\n\", end=\"\")\n"
                            },
    "tokens-kw/end-min":  {
                              "title":  "Closing a node block with end",
                              "ouro":  "node main\n    quizPts := 42\n    quizPts -\u003e Print\nend\n",
                              "output":  "42",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long quizPts = 42;\n    std::cout \u003c\u003c quizPts;\n}\n",
                              "cs":  "long quizPts = 42;\nSystem.Console.Write(quizPts);\n",
                              "py":  "quiz_pts = 42\nprint(quiz_pts, end=\"\")\n"
                          },
    "tokens-kw/end-real":  {
                               "title":  "Multiple blocks closed by end",
                               "ouro":  "record node CinemaPass\n    Int64 hallNum\n    string seatCode\nend\n\nnode main\n    ticket := [4, \"G12\"] -\u003c CinemaPass\n    [\"Hall \", ticket.hallNum, \" Seat \", ticket.seatCode, \"\\n\"] -\u003c Print\nend\n",
                               "output":  "Hall 4 Seat G12\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nstruct CinemaPass { long long hallNum; std::string seatCode; };\nint main() {\n    const CinemaPass ticket{4, \"G12\"};\n    std::cout \u003c\u003c \"Hall \" \u003c\u003c ticket.hallNum \u003c\u003c \" Seat \" \u003c\u003c ticket.seatCode \u003c\u003c \"\\n\";\n}\n",
                               "cs":  "CinemaPass ticket = new(4, \"G12\");\nSystem.Console.Write($\"Hall {ticket.HallNum} Seat {ticket.SeatCode}\\n\");\nreadonly record struct CinemaPass(long HallNum, string SeatCode);\n",
                               "py":  "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass CinemaPass:\n    hall_num: int\n    seat_code: str\nticket = CinemaPass(4, \"G12\")\nprint(f\"Hall {ticket.hall_num} Seat {ticket.seat_code}\\n\", end=\"\")\n"
                           },
    "tokens-kw/in-min":  {
                             "title":  "Single input port with In",
                             "ouro":  "node DoubleDose In[doseMg] Out[twiceMg]\n    twiceMg := doseMg * 2\nend\n\nnode main\n    resultMg := 15 -\u003e DoubleDose\n    resultMg -\u003e Print\nend\n",
                             "output":  "30",
                             "exit":  0,
                             "cpp":  "#include \u003ciostream\u003e\nlong long doubleDose(long long doseMg) { return doseMg * 2; }\nint main() { std::cout \u003c\u003c doubleDose(15); }\n",
                             "cs":  "long DoubleDose(long doseMg) =\u003e doseMg * 2;\nSystem.Console.Write(DoubleDose(15));\n",
                             "py":  "def double_dose(dose_mg):\n    return dose_mg * 2\nprint(double_dose(15), end=\"\")\n"
                         },
    "tokens-kw/in-real":  {
                              "title":  "Multi-input framing perimeter node",
                              "ouro":  "node FramePerimeter In[panelW, panelH] Out[trimCm]\n    trimCm := 2 * (panelW + panelH)\nend\n\nnode main\n    trimNeeded := [45, 30] -\u003c FramePerimeter\n    [\"Trim: \", trimNeeded, \" cm\\n\"] -\u003c Print\nend\n",
                              "output":  "Trim: 150 cm\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nlong long framePerimeter(long long panelW, long long panelH) { return 2 * (panelW + panelH); }\nint main() {\n    long long trimNeeded = framePerimeter(45, 30);\n    std::cout \u003c\u003c \"Trim: \" \u003c\u003c trimNeeded \u003c\u003c \" cm\\n\";\n}\n",
                              "cs":  "long FramePerimeter(long panelW, long panelH) =\u003e 2 * (panelW + panelH);\nlong trimNeeded = FramePerimeter(45, 30);\nSystem.Console.Write($\"Trim: {trimNeeded} cm\\n\");\n",
                              "py":  "def frame_perimeter(panel_w, panel_h):\n    return 2 * (panel_w + panel_h)\ntrim_needed = frame_perimeter(45, 30)\nprint(f\"Trim: {trim_needed} cm\\n\", end=\"\")\n"
                          },
    "tokens-kw/out-min":  {
                              "title":  "Zero-input node with Out",
                              "ouro":  "node DefaultHttpPort Out[portNum]\n    portNum := 8080\nend\n\nnode main\n    DefaultHttpPort -\u003e Print\nend\n",
                              "output":  "8080",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nlong long defaultHttpPort() { return 8080; }\nint main() { std::cout \u003c\u003c defaultHttpPort(); }\n",
                              "cs":  "long DefaultHttpPort() =\u003e 8080;\nSystem.Console.Write(DefaultHttpPort());\n",
                              "py":  "def default_http_port():\n    return 8080\nprint(default_http_port(), end=\"\")\n"
                          },
    "tokens-kw/out-real":  {
                               "title":  "Multiple outputs splitting stopwatch seconds",
                               "ouro":  "rawSecs := 185\n\nnode SplitSeconds Out[wholeMins, remSecs]\n    wholeMins := rawSecs / 60\n    remSecs := rawSecs % 60\nend\n\nnode main\n    mins := 0\n    secs := 0\n    SplitSeconds \u003e- [mins, secs]\n    [mins, \"m \", secs, \"s\\n\"] -\u003c Print\nend\n",
                               "output":  "3m 5s\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\n#include \u003cutility\u003e\nlong long rawSecs = 185;\nstd::pair\u003clong long, long long\u003e splitSeconds() {\n    return {rawSecs / 60, rawSecs % 60};\n}\nint main() {\n    auto [mins, secs] = splitSeconds();\n    std::cout \u003c\u003c mins \u003c\u003c \"m \" \u003c\u003c secs \u003c\u003c \"s\\n\";\n}\n",
                               "cs":  "long rawSecs = 185;\n(long mins, long secs) SplitSeconds() =\u003e (rawSecs / 60, rawSecs % 60);\nvar (mins, secs) = SplitSeconds();\nSystem.Console.Write($\"{mins}m {secs}s\\n\");\n",
                               "py":  "raw_secs = 185\ndef split_seconds():\n    return raw_secs // 60, raw_secs % 60\nmins, secs = split_seconds()\nprint(f\"{mins}m {secs}s\\n\", end=\"\")\n"
                           },
    "tokens-kw/struct-min":  {
                                 "title":  "Mutable struct node",
                                 "ouro":  "struct node Lamp\n    bool lit\nend\n\nnode main\n    hallLamp := false -\u003e Lamp\n    hallLamp.lit = true\n    hallLamp.lit -\u003e Print\nend\n",
                                 "output":  "true",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nstruct Lamp { bool lit; };\nint main() {\n    Lamp hallLamp{false};\n    hallLamp.lit = true;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c hallLamp.lit;\n}\n",
                                 "cs":  "var hallLamp = new Lamp { Lit = false };\nhallLamp.Lit = true;\nSystem.Console.Write(hallLamp.Lit ? \"true\" : \"false\");\nstruct Lamp { public bool Lit; }\n",
                                 "py":  "from dataclasses import dataclass\n@dataclass\nclass Lamp:\n    lit: bool\nhall_lamp = Lamp(False)\nhall_lamp.lit = True\nprint(\"true\" if hall_lamp.lit else \"false\", end=\"\")\n"
                             },
    "tokens-kw/struct-real":  {
                                  "title":  "Rover position struct updated in place",
                                  "ouro":  "struct node RoverPos\n    Int64 gridX\n    Int64 gridY\nend\n\nnode main\n    scout := [4, 9] -\u003c RoverPos\n    scout.gridX = scout.gridX + 2\n    [\"(\", scout.gridX, \",\", scout.gridY, \")\\n\"] -\u003c Print\nend\n",
                                  "output":  "(6,9)\n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nstruct RoverPos { long long gridX; long long gridY; };\nint main() {\n    RoverPos scout{4, 9};\n    scout.gridX += 2;\n    std::cout \u003c\u003c \"(\" \u003c\u003c scout.gridX \u003c\u003c \",\" \u003c\u003c scout.gridY \u003c\u003c \")\\n\";\n}\n",
                                  "cs":  "var scout = new RoverPos(4, 9);\nscout.GridX += 2;\nSystem.Console.Write($\"({scout.GridX},{scout.GridY})\\n\");\nstruct RoverPos(long x, long y) { public long GridX = x; public long GridY = y; }\n",
                                  "py":  "from dataclasses import dataclass\n@dataclass\nclass RoverPos:\n    grid_x: int\n    grid_y: int\nscout = RoverPos(4, 9)\nscout.grid_x += 2\nprint(f\"({scout.grid_x},{scout.grid_y})\\n\", end=\"\")\n"
                              },
    "tokens-kw/record-min":  {
                                 "title":  "Immutable record node",
                                 "ouro":  "record node LockerPin\n    Int64 pinCode\nend\n\nnode main\n    locker := 7391 -\u003e LockerPin\n    locker.pinCode -\u003e Print\nend\n",
                                 "output":  "7391",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nstruct LockerPin { long long pinCode; };\nint main() {\n    const LockerPin locker{7391};\n    std::cout \u003c\u003c locker.pinCode;\n}\n",
                                 "cs":  "var locker = new LockerPin(7391);\nSystem.Console.Write(locker.PinCode);\nreadonly record struct LockerPin(long PinCode);\n",
                                 "py":  "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass LockerPin:\n    pin_code: int\nlocker = LockerPin(7391)\nprint(locker.pin_code, end=\"\")\n"
                             },
    "tokens-kw/record-real":  {
                                  "title":  "Immutable GPS waypoint record",
                                  "ouro":  "record node Waypoint\n    Float64 latDeg\n    Float64 lonDeg\nend\n\nnode main\n    harbor := [37.77, -122.41] -\u003c Waypoint\n    [\"Lat \", harbor.latDeg, \" Lon \", harbor.lonDeg, \"\\n\"] -\u003c Print\nend\n",
                                  "output":  "Lat 37.77 Lon -122.41\n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nstruct Waypoint { double latDeg; double lonDeg; };\nint main() {\n    const Waypoint harbor{37.77, -122.41};\n    std::cout \u003c\u003c \"Lat \" \u003c\u003c harbor.latDeg \u003c\u003c \" Lon \" \u003c\u003c harbor.lonDeg \u003c\u003c \"\\n\";\n}\n",
                                  "cs":  "var harbor = new Waypoint(37.77, -122.41);\nSystem.Console.Write($\"Lat {harbor.LatDeg} Lon {harbor.LonDeg}\\n\");\nreadonly record struct Waypoint(double LatDeg, double LonDeg);\n",
                                  "py":  "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Waypoint:\n    lat_deg: float\n    lon_deg: float\nharbor = Waypoint(37.77, -122.41)\nprint(f\"Lat {harbor.lat_deg} Lon {harbor.lon_deg}\\n\", end=\"\")\n"
                              },
    "tokens-kw/main-min":  {
                               "title":  "Entry point node main",
                               "ouro":  "node main\n    releaseYear := 2026\n    releaseYear -\u003e Print\nend\n",
                               "output":  "2026",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long releaseYear = 2026;\n    std::cout \u003c\u003c releaseYear;\n}\n",
                               "cs":  "long releaseYear = 2026;\nSystem.Console.Write(releaseYear);\n",
                               "py":  "release_year = 2026\nprint(release_year, end=\"\")\n"
                           },
    "tokens-kw/main-real":  {
                                "title":  "main orchestrating helper nodes",
                                "ouro":  "node EmitBootBanner Out[header]\n    header := \"[BOOT] Telemetry OK\\n\"\nend\n\nnode main\n    EmitBootBanner -\u003e Print\n    \"Services ready\\n\" -\u003e Print\nend\n",
                                "output":  "[BOOT] Telemetry OK\nServices ready\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nstd::string emitBootBanner() { return \"[BOOT] Telemetry OK\\n\"; }\nint main() {\n    std::cout \u003c\u003c emitBootBanner() \u003c\u003c \"Services ready\\n\";\n}\n",
                                "cs":  "string EmitBootBanner() =\u003e \"[BOOT] Telemetry OK\\n\";\nSystem.Console.Write(EmitBootBanner());\nSystem.Console.Write(\"Services ready\\n\");\n",
                                "py":  "def emit_boot_banner():\n    return \"[BOOT] Telemetry OK\\n\"\nprint(emit_boot_banner(), end=\"\")\nprint(\"Services ready\\n\", end=\"\")\n"
                            },
    "tokens-kw/list-min":  {
                               "title":  "Growable Int64 List[]",
                               "ouro":  "tickVal := 0\n\nnode NextClick Out[cpm]\n    tickVal = tickVal + 12\n    cpm := tickVal\nend\n\nnode main\n    geigerCounts := Int64 List[]\n    geigerCounts \u003c~ NextClick\n    geigerCounts \u003c~ NextClick\n    geigerCounts -\u003e Print\nend\n",
                               "output":  "Index 0 [12]\nIndex 1 [24]\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nlong long tickVal = 0;\nlong long nextClick() { tickVal += 12; return tickVal; }\nint main() {\n    std::vector\u003clong long\u003e geigerCounts;\n    geigerCounts.push_back(nextClick());\n    geigerCounts.push_back(nextClick());\n    for (size_t i = 0; i \u003c geigerCounts.size(); ++i)\n        std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\" \u003c\u003c geigerCounts[i] \u003c\u003c \"]\\n\";\n}\n",
                               "cs":  "using System.Collections.Generic;\nlong tickVal = 0;\nlong NextClick() { tickVal += 12; return tickVal; }\nvar geigerCounts = new List\u003clong\u003e { NextClick(), NextClick() };\nfor (int i = 0; i \u003c geigerCounts.Count; i++)\n    System.Console.Write($\"Index {i} [{geigerCounts[i]}]\\n\");\n",
                               "py":  "tick_val = 0\ndef next_click():\n    global tick_val\n    tick_val += 12\n    return tick_val\ngeiger_counts = [next_click(), next_click()]\nfor i, v in enumerate(geiger_counts):\n    print(f\"Index {i} [{v}]\\n\", end=\"\")\n"
                           },
    "tokens-kw/list-real":  {
                                "title":  "Collecting parallel route stops into lists",
                                "ouro":  "legIdx := 0\n\nnode NextRouteLeg Out[stopName, delayMin]\n    legIdx++\n    stopName := \"\"\n    delayMin := 0\n    stopName -[ legIdx == 1 \u003c- \"Depot\" | true \u003c- \"Pier\" ]\n    delayMin -[ legIdx == 1 \u003c- 0 | true \u003c- 4 ]\nend\n\nnode EchoLeg In[stopName, delayMin]\n    [stopName, \": +\", delayMin, \"m\\n\"] -\u003c Print\nend\n\nnode main\n    busStops := string List[]\n    delayMins := Int64 List[]\n    NextRouteLeg \u003e~ [busStops, delayMins]\n    NextRouteLeg \u003e~ [busStops, delayMins]\n    [busStops, delayMins] ~\u003c EchoLeg\nend\n",
                                "output":  "Depot: +0m\nPier: +4m\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\n#include \u003cutility\u003e\n#include \u003cvector\u003e\nlong long legIdx = 0;\nstd::pair\u003cstd::string, long long\u003e nextRouteLeg() {\n    legIdx++;\n    return legIdx == 1 ? std::pair{\"Depot\", 0LL} : std::pair{\"Pier\", 4LL};\n}\nint main() {\n    std::vector\u003cstd::string\u003e busStops;\n    std::vector\u003clong long\u003e delayMins;\n    for (int k = 0; k \u003c 2; ++k) {\n        auto [s, d] = nextRouteLeg();\n        busStops.push_back(s);\n        delayMins.push_back(d);\n    }\n    for (size_t i = 0; i \u003c busStops.size(); ++i)\n        std::cout \u003c\u003c busStops[i] \u003c\u003c \": +\" \u003c\u003c delayMins[i] \u003c\u003c \"m\\n\";\n}\n",
                                "cs":  "using System.Collections.Generic;\nlong legIdx = 0;\n(string, long) NextRouteLeg() { legIdx++; return legIdx == 1 ? (\"Depot\", 0) : (\"Pier\", 4); }\nvar busStops = new List\u003cstring\u003e();\nvar delayMins = new List\u003clong\u003e();\nfor (int k = 0; k \u003c 2; k++) { var (s, d) = NextRouteLeg(); busStops.Add(s); delayMins.Add(d); }\nfor (int i = 0; i \u003c busStops.Count; i++)\n    System.Console.Write($\"{busStops[i]}: +{delayMins[i]}m\\n\");\n",
                                "py":  "leg_idx = 0\ndef next_route_leg():\n    global leg_idx\n    leg_idx += 1\n    return (\"Depot\", 0) if leg_idx == 1 else (\"Pier\", 4)\nbus_stops, delay_mins = [], []\nfor _ in range(2):\n    s, d = next_route_leg()\n    bus_stops.append(s)\n    delay_mins.append(d)\nfor s, d in zip(bus_stops, delay_mins):\n    print(f\"{s}: +{d}m\\n\", end=\"\")\n"
                            },
    "tokens-kw/print-min":  {
                                "title":  "Single scalar Print wire",
                                "ouro":  "node main\n    \"ping\" -\u003e Print\nend\n",
                                "output":  "ping",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c \"ping\"; }\n",
                                "cs":  "System.Console.Write(\"ping\");\n",
                                "py":  "print(\"ping\", end=\"\")\n"
                            },
    "tokens-kw/print-real":  {
                                 "title":  "POS line item printed via fork-in",
                                 "ouro":  "node main\n    skuLabel := \"USB-C Cable\"\n    unitDollars := 19\n    [skuLabel, \": $\", unitDollars, \"\\n\"] -\u003c Print\nend\n",
                                 "output":  "USB-C Cable: $19\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    std::string skuLabel = \"USB-C Cable\";\n    long long unitDollars = 19;\n    std::cout \u003c\u003c skuLabel \u003c\u003c \": $\" \u003c\u003c unitDollars \u003c\u003c \"\\n\";\n}\n",
                                 "cs":  "string skuLabel = \"USB-C Cable\";\nlong unitDollars = 19;\nSystem.Console.Write($\"{skuLabel}: ${unitDollars}\\n\");\n",
                                 "py":  "sku_label = \"USB-C Cable\"\nunit_dollars = 19\nprint(f\"{sku_label}: ${unit_dollars}\\n\", end=\"\")\n"
                             },
    "tokens-kw/exit-min":  {
                               "title":  "Immediate standalone Exit",
                               "ouro":  "node main\n    \"starting\\n\" -\u003e Print\n    Exit\n    \"unreachable\\n\" -\u003e Print\nend\n",
                               "output":  "starting\n",
                               "exit":  1,
                               "cpp":  "#include \u003ccstdlib\u003e\n#include \u003ciostream\u003e\nint main() {\n    std::cout \u003c\u003c \"starting\\n\";\n    std::exit(1);\n    std::cout \u003c\u003c \"unreachable\\n\";\n}\n",
                               "cs":  "System.Console.Write(\"starting\\n\");\nSystem.Environment.Exit(1);\nSystem.Console.Write(\"unreachable\\n\");\n",
                               "py":  "import sys\nprint(\"starting\\n\", end=\"\")\nsys.exit(1)\nprint(\"unreachable\\n\", end=\"\")\n"
                           },
    "tokens-kw/exit-real":  {
                                "title":  "Overpressure guard triggering Exit",
                                "ouro":  "node main\n    boilerKpa := 950\n    -[ boilerKpa \u003e 900 -\u003e Exit ]-\n    \"Valve open\\n\" -\u003e Print\nend\n",
                                "output":  "",
                                "exit":  1,
                                "cpp":  "#include \u003ccstdlib\u003e\n#include \u003ciostream\u003e\nint main() {\n    long long boilerKpa = 950;\n    if (boilerKpa \u003e 900) std::exit(1);\n    std::cout \u003c\u003c \"Valve open\\n\";\n}\n",
                                "cs":  "long boilerKpa = 950;\nif (boilerKpa \u003e 900) System.Environment.Exit(1);\nSystem.Console.Write(\"Valve open\\n\");\n",
                                "py":  "import sys\nboiler_kpa = 950\nif boiler_kpa \u003e 900:\n    sys.exit(1)\nprint(\"Valve open\\n\", end=\"\")\n"
                            },
    "tokens-kw/and-min":  {
                              "title":  "Logical conjunction with and",
                              "ouro":  "node main\n    hasBadge := true\n    gateUnlocked := false\n    (hasBadge and gateUnlocked) -\u003e Print\nend\n",
                              "output":  "false",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() {\n    bool hasBadge = true, gateUnlocked = false;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c (hasBadge \u0026\u0026 gateUnlocked);\n}\n",
                              "cs":  "bool hasBadge = true, gateUnlocked = false;\nSystem.Console.Write((hasBadge \u0026\u0026 gateUnlocked) ? \"true\" : \"false\");\n",
                              "py":  "has_badge = True\ngate_unlocked = False\nprint(\"true\" if (has_badge and gate_unlocked) else \"false\", end=\"\")\n"
                          },
    "tokens-kw/and-real":  {
                               "title":  "Ferry boarding eligibility check",
                               "ouro":  "node main\n    riderAge := 21\n    validPass := true\n    boardOk := riderAge \u003e= 18 and validPass\n    [\"Allowed: \", boardOk, \"\\n\"] -\u003c Print\nend\n",
                               "output":  "Allowed: true\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long riderAge = 21;\n    bool validPass = true;\n    bool boardOk = riderAge \u003e= 18 \u0026\u0026 validPass;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c \"Allowed: \" \u003c\u003c boardOk \u003c\u003c \"\\n\";\n}\n",
                               "cs":  "long riderAge = 21;\nbool validPass = true;\nbool boardOk = riderAge \u003e= 18 \u0026\u0026 validPass;\nSystem.Console.Write($\"Allowed: {(boardOk ? \"true\" : \"false\")}\\n\");\n",
                               "py":  "rider_age = 21\nvalid_pass = True\nboard_ok = rider_age \u003e= 18 and valid_pass\nprint(f\"Allowed: {\u0027true\u0027 if board_ok else \u0027false\u0027}\\n\", end=\"\")\n"
                           },
    "tokens-kw/or-min":  {
                             "title":  "Logical disjunction with or",
                             "ouro":  "node main\n    isEditor := false\n    isReviewer := true\n    (isEditor or isReviewer) -\u003e Print\nend\n",
                             "output":  "true",
                             "exit":  0,
                             "cpp":  "#include \u003ciostream\u003e\nint main() {\n    bool isEditor = false, isReviewer = true;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c (isEditor || isReviewer);\n}\n",
                             "cs":  "bool isEditor = false, isReviewer = true;\nSystem.Console.Write((isEditor || isReviewer) ? \"true\" : \"false\");\n",
                             "py":  "is_editor = False\nis_reviewer = True\nprint(\"true\" if (is_editor or is_reviewer) else \"false\", end=\"\")\n"
                         },
    "tokens-kw/or-real":  {
                              "title":  "Weather launch hold condition",
                              "ouro":  "node main\n    rainMm := 0\n    gustKph := 62\n    holdLaunch := rainMm \u003e 10 or gustKph \u003e 50\n    [\"Hold launch: \", holdLaunch, \"\\n\"] -\u003c Print\nend\n",
                              "output":  "Hold launch: true\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long rainMm = 0, gustKph = 62;\n    bool holdLaunch = rainMm \u003e 10 || gustKph \u003e 50;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c \"Hold launch: \" \u003c\u003c holdLaunch \u003c\u003c \"\\n\";\n}\n",
                              "cs":  "long rainMm = 0, gustKph = 62;\nbool holdLaunch = rainMm \u003e 10 || gustKph \u003e 50;\nSystem.Console.Write($\"Hold launch: {(holdLaunch ? \"true\" : \"false\")}\\n\");\n",
                              "py":  "rain_mm = 0\ngust_kph = 62\nhold_launch = rain_mm \u003e 10 or gust_kph \u003e 50\nprint(f\"Hold launch: {\u0027true\u0027 if hold_launch else \u0027false\u0027}\\n\", end=\"\")\n"
                          },
    "tokens-kw/not-min":  {
                              "title":  "Boolean negation with not",
                              "ouro":  "node main\n    isArchived := false\n    (not isArchived) -\u003e Print\nend\n",
                              "output":  "true",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() {\n    bool isArchived = false;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c (!isArchived);\n}\n",
                              "cs":  "bool isArchived = false;\nSystem.Console.Write((!isArchived) ? \"true\" : \"false\");\n",
                              "py":  "is_archived = False\nprint(\"true\" if (not is_archived) else \"false\", end=\"\")\n"
                          },
    "tokens-kw/not-real":  {
                               "title":  "ATM kiosk availability check",
                               "ouro":  "node main\n    lineOffline := false\n    inService := false\n    kioskUp := (not lineOffline) and (not inService)\n    [\"ATM active: \", kioskUp, \"\\n\"] -\u003c Print\nend\n",
                               "output":  "ATM active: true\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() {\n    bool lineOffline = false, inService = false;\n    bool kioskUp = (!lineOffline) \u0026\u0026 (!inService);\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c \"ATM active: \" \u003c\u003c kioskUp \u003c\u003c \"\\n\";\n}\n",
                               "cs":  "bool lineOffline = false, inService = false;\nbool kioskUp = (!lineOffline) \u0026\u0026 (!inService);\nSystem.Console.Write($\"ATM active: {(kioskUp ? \"true\" : \"false\")}\\n\");\n",
                               "py":  "line_offline = False\nin_service = False\nkiosk_up = (not line_offline) and (not in_service)\nprint(f\"ATM active: {\u0027true\u0027 if kiosk_up else \u0027false\u0027}\\n\", end=\"\")\n"
                           },
    "tokens-kw/true-min":  {
                               "title":  "Boolean literal true",
                               "ouro":  "node main\n    sirenArmed := true\n    sirenArmed -\u003e Print\nend\n",
                               "output":  "true",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() { bool sirenArmed = true; std::cout \u003c\u003c std::boolalpha \u003c\u003c sirenArmed; }\n",
                               "cs":  "bool sirenArmed = true; System.Console.Write(sirenArmed ? \"true\" : \"false\");\n",
                               "py":  "siren_armed = True\nprint(\"true\" if siren_armed else \"false\", end=\"\")\n"
                           },
    "tokens-kw/true-real":  {
                                "title":  "Crane hoist brake lock guard",
                                "ouro":  "node EmitHold\n    \"Brake locked\\n\" -\u003e Print\nend\n\nnode main\n    hoistLocked := true\n    -[ hoistLocked -\u003e EmitHold ]-\nend\n",
                                "output":  "Brake locked\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nvoid emitHold() { std::cout \u003c\u003c \"Brake locked\\n\"; }\nint main() { bool hoistLocked = true; if (hoistLocked) emitHold(); }\n",
                                "cs":  "void EmitHold() =\u003e System.Console.Write(\"Brake locked\\n\");\nbool hoistLocked = true;\nif (hoistLocked) EmitHold();\n",
                                "py":  "def emit_hold():\n    print(\"Brake locked\\n\", end=\"\")\nhoist_locked = True\nif hoist_locked:\n    emit_hold()\n"
                            },
    "tokens-kw/false-min":  {
                                "title":  "Boolean literal false",
                                "ouro":  "node main\n    micMuted := false\n    micMuted -\u003e Print\nend\n",
                                "output":  "false",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() { bool micMuted = false; std::cout \u003c\u003c std::boolalpha \u003c\u003c micMuted; }\n",
                                "cs":  "bool micMuted = false; System.Console.Write(micMuted ? \"true\" : \"false\");\n",
                                "py":  "mic_muted = False\nprint(\"true\" if mic_muted else \"false\", end=\"\")\n"
                            },
    "tokens-kw/false-real":  {
                                 "title":  "OTP retry loop starting from false",
                                 "ouro":  "otpMatched := false\ntries := 0\n\nnode AttemptOtp\n    tries++\n    otpMatched -[ tries == 2 \u003c- true ]\nend\n\nnode main\n    ~[ not otpMatched ]~\u003e AttemptOtp\n    [\"Matched on try \", tries, \"\\n\"] -\u003c Print\nend\n",
                                 "output":  "Matched on try 2\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nbool otpMatched = false;\nlong long tries = 0;\nvoid attemptOtp() { tries++; if (tries == 2) otpMatched = true; }\nint main() {\n    while (!otpMatched) attemptOtp();\n    std::cout \u003c\u003c \"Matched on try \" \u003c\u003c tries \u003c\u003c \"\\n\";\n}\n",
                                 "cs":  "bool otpMatched = false;\nlong tries = 0;\nvoid AttemptOtp() { tries++; if (tries == 2) otpMatched = true; }\nwhile (!otpMatched) AttemptOtp();\nSystem.Console.Write($\"Matched on try {tries}\\n\");\n",
                                 "py":  "otp_matched = False\ntries = 0\ndef attempt_otp():\n    global otp_matched, tries\n    tries += 1\n    if tries == 2:\n        otp_matched = True\nwhile not otp_matched:\n    attempt_otp()\nprint(f\"Matched on try {tries}\\n\", end=\"\")\n"
                             },
    "tokens-kw/bool-min":  {
                               "title":  "Explicit bool declaration",
                               "ouro":  "node main\n    bool trayReady := true\n    trayReady -\u003e Print\nend\n",
                               "output":  "true",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() { bool trayReady = true; std::cout \u003c\u003c std::boolalpha \u003c\u003c trayReady; }\n",
                               "cs":  "bool trayReady = true; System.Console.Write(trayReady ? \"true\" : \"false\");\n",
                               "py":  "tray_ready: bool = True\nprint(\"true\" if tray_ready else \"false\", end=\"\")\n"
                           },
    "tokens-kw/bool-real":  {
                                "title":  "Irrigation valve struct with bool field",
                                "ouro":  "struct node Sprinkler\n    bool active\n    Int64 litersMin\nend\n\nnode main\n    lawn := [false, 14] -\u003c Sprinkler\n    lawn.active = true\n    [\"Active=\", lawn.active, \" Flow=\", lawn.litersMin, \"\\n\"] -\u003c Print\nend\n",
                                "output":  "Active=true Flow=14\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nstruct Sprinkler { bool active; long long litersMin; };\nint main() {\n    Sprinkler lawn{false, 14};\n    lawn.active = true;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c \"Active=\" \u003c\u003c lawn.active \u003c\u003c \" Flow=\" \u003c\u003c lawn.litersMin \u003c\u003c \"\\n\";\n}\n",
                                "cs":  "var lawn = new Sprinkler(false, 14);\nlawn.Active = true;\nSystem.Console.Write($\"Active={(lawn.Active ? \"true\" : \"false\")} Flow={lawn.LitersMin}\\n\");\nstruct Sprinkler(bool active, long litersMin) { public bool Active = active; public long LitersMin = litersMin; }\n",
                                "py":  "from dataclasses import dataclass\n@dataclass\nclass Sprinkler:\n    active: bool\n    liters_min: int\nlawn = Sprinkler(False, 14)\nlawn.active = True\nprint(f\"Active={\u0027true\u0027 if lawn.active else \u0027false\u0027} Flow={lawn.liters_min}\\n\", end=\"\")\n"
                            },
    "tokens-kw/int8-min":  {
                               "title":  "Explicit Int8 binding",
                               "ouro":  "node main\n    Int8 trimOffset := -12\n    trimOffset -\u003e Print\nend\n",
                               "output":  "-12",
                               "exit":  0,
                               "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() { int8_t trimOffset = -12; std::cout \u003c\u003c static_cast\u003cint\u003e(trimOffset); }\n",
                               "cs":  "sbyte trimOffset = -12; System.Console.Write(trimOffset);\n",
                               "py":  "trim_offset = -12\nprint(trim_offset, end=\"\")\n"
                           },
    "tokens-kw/int8-real":  {
                                "title":  "Signed 8-bit altitude wrap",
                                "ouro":  "node main\n    Int8 altByte := 120\n    altByte = altByte + 15\n    altByte -\u003e Print\nend\n",
                                "output":  "-121",
                                "exit":  0,
                                "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    int8_t altByte = 120;\n    altByte = static_cast\u003cint8_t\u003e(altByte + 15);\n    std::cout \u003c\u003c static_cast\u003cint\u003e(altByte);\n}\n",
                                "cs":  "sbyte altByte = 120;\naltByte = unchecked((sbyte)(altByte + 15));\nSystem.Console.Write(altByte);\n",
                                "py":  "alt_byte = 120\nalt_byte = ((alt_byte + 15 + 128) % 256) - 128\nprint(alt_byte, end=\"\")\n"
                            },
    "tokens-kw/int16-min":  {
                                "title":  "Explicit Int16 binding",
                                "ouro":  "node main\n    Int16 sonarDepth := -450\n    sonarDepth -\u003e Print\nend\n",
                                "output":  "-450",
                                "exit":  0,
                                "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() { int16_t sonarDepth = -450; std::cout \u003c\u003c sonarDepth; }\n",
                                "cs":  "short sonarDepth = -450; System.Console.Write(sonarDepth);\n",
                                "py":  "sonar_depth = -450\nprint(sonar_depth, end=\"\")\n"
                            },
    "tokens-kw/int16-real":  {
                                 "title":  "16-bit audio PCM wrap",
                                 "ouro":  "node main\n    Int16 pcmLevel := 32000\n    pcmLevel = pcmLevel + 1000\n    pcmLevel -\u003e Print\nend\n",
                                 "output":  "-32536",
                                 "exit":  0,
                                 "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    int16_t pcmLevel = 32000;\n    pcmLevel = static_cast\u003cint16_t\u003e(pcmLevel + 1000);\n    std::cout \u003c\u003c pcmLevel;\n}\n",
                                 "cs":  "short pcmLevel = 32000;\npcmLevel = unchecked((short)(pcmLevel + 1000));\nSystem.Console.Write(pcmLevel);\n",
                                 "py":  "pcm_level = 32000\npcm_level = ((pcm_level + 1000 + 32768) % 65536) - 32768\nprint(pcm_level, end=\"\")\n"
                             },
    "tokens-kw/int32-min":  {
                                "title":  "Explicit Int32 binding",
                                "ouro":  "node main\n    Int32 postalCode := 90210\n    postalCode -\u003e Print\nend\n",
                                "output":  "90210",
                                "exit":  0,
                                "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() { int32_t postalCode = 90210; std::cout \u003c\u003c postalCode; }\n",
                                "cs":  "int postalCode = 90210; System.Console.Write(postalCode);\n",
                                "py":  "postal_code = 90210\nprint(postal_code, end=\"\")\n"
                            },
    "tokens-kw/int32-real":  {
                                 "title":  "Cafe register balance in Int32 cents",
                                 "ouro":  "node main\n    Int32 tillCents := 150000\n    tillCents = tillCents - 42500\n    [\"Balance: \", tillCents, \"\\n\"] -\u003c Print\nend\n",
                                 "output":  "Balance: 107500\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    int32_t tillCents = 150000;\n    tillCents -= 42500;\n    std::cout \u003c\u003c \"Balance: \" \u003c\u003c tillCents \u003c\u003c \"\\n\";\n}\n",
                                 "cs":  "int tillCents = 150000;\ntillCents -= 42500;\nSystem.Console.Write($\"Balance: {tillCents}\\n\");\n",
                                 "py":  "till_cents = 150000\ntill_cents -= 42500\nprint(f\"Balance: {till_cents}\\n\", end=\"\")\n"
                             },
    "tokens-kw/int64-min":  {
                                "title":  "Explicit Int64 binding",
                                "ouro":  "node main\n    Int64 milkyWayStars := 400000000000\n    milkyWayStars -\u003e Print\nend\n",
                                "output":  "400000000000",
                                "exit":  0,
                                "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() { int64_t milkyWayStars = 400000000000LL; std::cout \u003c\u003c milkyWayStars; }\n",
                                "cs":  "long milkyWayStars = 400000000000L; System.Console.Write(milkyWayStars);\n",
                                "py":  "milky_way_stars = 400000000000\nprint(milky_way_stars, end=\"\")\n"
                            },
    "tokens-kw/int64-real":  {
                                 "title":  "Disk quota tracker in Int64 bytes",
                                 "ouro":  "node main\n    Int64 diskFreeBytes := 8589934592\n    diskFreeBytes = diskFreeBytes - 1073741824\n    [\"Free bytes: \", diskFreeBytes, \"\\n\"] -\u003c Print\nend\n",
                                 "output":  "Free bytes: 7516192768\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    int64_t diskFreeBytes = 8589934592LL;\n    diskFreeBytes -= 1073741824LL;\n    std::cout \u003c\u003c \"Free bytes: \" \u003c\u003c diskFreeBytes \u003c\u003c \"\\n\";\n}\n",
                                 "cs":  "long diskFreeBytes = 8589934592L;\ndiskFreeBytes -= 1073741824L;\nSystem.Console.Write($\"Free bytes: {diskFreeBytes}\\n\");\n",
                                 "py":  "disk_free_bytes = 8589934592\ndisk_free_bytes -= 1073741824\nprint(f\"Free bytes: {disk_free_bytes}\\n\", end=\"\")\n"
                             },
    "tokens-kw/uint8-min":  {
                                "title":  "Explicit UInt8 binding",
                                "ouro":  "node main\n    UInt8 redChannel := 255\n    redChannel -\u003e Print\nend\n",
                                "output":  "255",
                                "exit":  0,
                                "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() { uint8_t redChannel = 255; std::cout \u003c\u003c static_cast\u003cunsigned\u003e(redChannel); }\n",
                                "cs":  "byte redChannel = 255; System.Console.Write(redChannel);\n",
                                "py":  "red_channel = 255\nprint(red_channel, end=\"\")\n"
                            },
    "tokens-kw/uint8-real":  {
                                 "title":  "Unsigned 8-bit packet sequence wrap",
                                 "ouro":  "node main\n    UInt8 seqByte := 240\n    seqByte = seqByte + 25\n    seqByte -\u003e Print\nend\n",
                                 "output":  "9",
                                 "exit":  0,
                                 "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    uint8_t seqByte = 240;\n    seqByte = static_cast\u003cuint8_t\u003e(seqByte + 25);\n    std::cout \u003c\u003c static_cast\u003cunsigned\u003e(seqByte);\n}\n",
                                 "cs":  "byte seqByte = 240;\nseqByte = unchecked((byte)(seqByte + 25));\nSystem.Console.Write(seqByte);\n",
                                 "py":  "seq_byte = 240\nseq_byte = (seq_byte + 25) % 256\nprint(seq_byte, end=\"\")\n"
                             },
    "tokens-kw/uint16-min":  {
                                 "title":  "Explicit UInt16 binding",
                                 "ouro":  "node main\n    UInt16 httpsPort := 443\n    httpsPort -\u003e Print\nend\n",
                                 "output":  "443",
                                 "exit":  0,
                                 "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() { uint16_t httpsPort = 443; std::cout \u003c\u003c httpsPort; }\n",
                                 "cs":  "ushort httpsPort = 443; System.Console.Write(httpsPort);\n",
                                 "py":  "https_port = 443\nprint(https_port, end=\"\")\n"
                             },
    "tokens-kw/uint16-real":  {
                                  "title":  "16-bit frame counter wrap",
                                  "ouro":  "node main\n    UInt16 frameSeq := 65500\n    frameSeq = frameSeq + 100\n    frameSeq -\u003e Print\nend\n",
                                  "output":  "64",
                                  "exit":  0,
                                  "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    uint16_t frameSeq = 65500;\n    frameSeq = static_cast\u003cuint16_t\u003e(frameSeq + 100);\n    std::cout \u003c\u003c frameSeq;\n}\n",
                                  "cs":  "ushort frameSeq = 65500;\nframeSeq = unchecked((ushort)(frameSeq + 100));\nSystem.Console.Write(frameSeq);\n",
                                  "py":  "frame_seq = 65500\nframe_seq = (frame_seq + 100) % 65536\nprint(frame_seq, end=\"\")\n"
                              },
    "tokens-kw/uint32-min":  {
                                 "title":  "Explicit UInt32 binding",
                                 "ouro":  "node main\n    UInt32 rgbaMask := 4278190335\n    rgbaMask -\u003e Print\nend\n",
                                 "output":  "4278190335",
                                 "exit":  0,
                                 "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() { uint32_t rgbaMask = 4278190335U; std::cout \u003c\u003c rgbaMask; }\n",
                                 "cs":  "uint rgbaMask = 4278190335U; System.Console.Write(rgbaMask);\n",
                                 "py":  "rgba_mask = 4278190335\nprint(rgba_mask, end=\"\")\n"
                             },
    "tokens-kw/uint32-real":  {
                                  "title":  "32-bit CRC mask XOR",
                                  "ouro":  "node main\n    UInt32 crcSeed := 4000000000\n    UInt32 flipped := crcSeed ^ 65535\n    flipped -\u003e Print\nend\n",
                                  "output":  "4000045055",
                                  "exit":  0,
                                  "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    uint32_t crcSeed = 4000000000U;\n    uint32_t flipped = crcSeed ^ 65535U;\n    std::cout \u003c\u003c flipped;\n}\n",
                                  "cs":  "uint crcSeed = 4000000000U;\nuint flipped = crcSeed ^ 65535U;\nSystem.Console.Write(flipped);\n",
                                  "py":  "crc_seed = 4000000000\nflipped = (crc_seed ^ 65535) \u0026 0xFFFFFFFF\nprint(flipped, end=\"\")\n"
                              },
    "tokens-kw/uint64-min":  {
                                 "title":  "Explicit UInt64 max literal",
                                 "ouro":  "node main\n    UInt64 maxCounter := 18446744073709551615\n    maxCounter -\u003e Print\nend\n",
                                 "output":  "18446744073709551615",
                                 "exit":  0,
                                 "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() { uint64_t maxCounter = 18446744073709551615ULL; std::cout \u003c\u003c maxCounter; }\n",
                                 "cs":  "ulong maxCounter = 18446744073709551615UL; System.Console.Write(maxCounter);\n",
                                 "py":  "max_counter = 18446744073709551615\nprint(max_counter, end=\"\")\n"
                             },
    "tokens-kw/uint64-real":  {
                                  "title":  "Logical right-shift on UInt64",
                                  "ouro":  "node main\n    UInt64 word64 := 18446744073709551615\n    UInt64 upper32 := word64 \u003e\u003e 32\n    upper32 -\u003e Print\nend\n",
                                  "output":  "4294967295",
                                  "exit":  0,
                                  "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    uint64_t word64 = 18446744073709551615ULL;\n    uint64_t upper32 = word64 \u003e\u003e 32;\n    std::cout \u003c\u003c upper32;\n}\n",
                                  "cs":  "ulong word64 = 18446744073709551615UL;\nulong upper32 = word64 \u003e\u003e 32;\nSystem.Console.Write(upper32);\n",
                                  "py":  "word64 = 18446744073709551615\nupper32 = word64 \u003e\u003e 32\nprint(upper32, end=\"\")\n"
                              },
    "tokens-kw/float32-min":  {
                                  "title":  "Explicit Float32 binding",
                                  "ouro":  "node main\n    Float32 micGain := 1.5\n    micGain -\u003e Print\nend\n",
                                  "output":  "1.5",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nint main() { float micGain = 1.5f; std::cout \u003c\u003c micGain; }\n",
                                  "cs":  "float micGain = 1.5f; System.Console.Write(micGain);\n",
                                  "py":  "mic_gain = 1.5\nprint(mic_gain, end=\"\")\n"
                              },
    "tokens-kw/float32-real":  {
                                   "title":  "Single-precision Float32 rounding",
                                   "ouro":  "node main\n    Float32 gearThird := 1.0\n    gearThird = gearThird / 3.0\n    gearThird -\u003e Print\nend\n",
                                   "output":  "0.33333334",
                                   "exit":  0,
                                   "cpp":  "#include \u003ciostream\u003e\nint main() {\n    float gearThird = 1.0f;\n    gearThird = gearThird / 3.0f;\n    std::cout \u003c\u003c gearThird;\n}\n",
                                   "cs":  "float gearThird = 1.0f;\ngearThird = gearThird / 3.0f;\nSystem.Console.Write(gearThird);\n",
                                   "py":  "import struct\ngear_third = struct.unpack(\"f\", struct.pack(\"f\", 1.0 / 3.0))[0]\nprint(f\"{gear_third:.8g}\", end=\"\")\n"
                               },
    "tokens-kw/float64-min":  {
                                  "title":  "Explicit Float64 binding",
                                  "ouro":  "node main\n    Float64 earthG := 9.80665\n    earthG -\u003e Print\nend\n",
                                  "output":  "9.80665",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nint main() { double earthG = 9.80665; std::cout \u003c\u003c earthG; }\n",
                                  "cs":  "double earthG = 9.80665; System.Console.Write(earthG);\n",
                                  "py":  "earth_g = 9.80665\nprint(earth_g, end=\"\")\n"
                              },
    "tokens-kw/float64-real":  {
                                   "title":  "Compound yield with Float64 exponent",
                                   "ouro":  "node main\n    Float64 bondAmount := 1000.0\n    Float64 yieldFactor := 1.05\n    Float64 matured := bondAmount * (yieldFactor ** 2.0)\n    matured -\u003e Print\nend\n",
                                   "output":  "1102.5",
                                   "exit":  0,
                                   "cpp":  "#include \u003ccmath\u003e\n#include \u003ciostream\u003e\nint main() {\n    double bondAmount = 1000.0, yieldFactor = 1.05;\n    double matured = bondAmount * std::pow(yieldFactor, 2.0);\n    std::cout \u003c\u003c matured;\n}\n",
                                   "cs":  "double bondAmount = 1000.0, yieldFactor = 1.05;\ndouble matured = bondAmount * System.Math.Pow(yieldFactor, 2.0);\nSystem.Console.Write(matured);\n",
                                   "py":  "bond_amount = 1000.0\nyield_factor = 1.05\nmatured = bond_amount * (yield_factor ** 2.0)\nprint(matured, end=\"\")\n"
                               },
    "tokens-kw/string-min":  {
                                 "title":  "Explicit string binding",
                                 "ouro":  "node main\n    string radioTag := \"Orion-7\"\n    radioTag -\u003e Print\nend\n",
                                 "output":  "Orion-7",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() { std::string radioTag = \"Orion-7\"; std::cout \u003c\u003c radioTag; }\n",
                                 "cs":  "string radioTag = \"Orion-7\"; System.Console.Write(radioTag);\n",
                                 "py":  "radio_tag = \"Orion-7\"\nprint(radio_tag, end=\"\")\n"
                             },
    "tokens-kw/string-real":  {
                                  "title":  "Ordinal comparison and string concatenation",
                                  "ouro":  "node main\n    string pilotA := \"Ada\"\n    string pilotB := \"Grace\"\n    [(pilotA \u003c pilotB), \" \", pilotA + \" \u0026 \" + pilotB, \"\\n\"] -\u003c Print\nend\n",
                                  "output":  "true Ada \u0026 Grace\n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    std::string pilotA = \"Ada\", pilotB = \"Grace\";\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c (pilotA \u003c pilotB) \u003c\u003c \" \" \u003c\u003c (pilotA + \" \u0026 \" + pilotB) \u003c\u003c \"\\n\";\n}\n",
                                  "cs":  "string pilotA = \"Ada\", pilotB = \"Grace\";\nSystem.Console.Write($\"{(string.CompareOrdinal(pilotA, pilotB) \u003c 0 ? \"true\" : \"false\")} {pilotA} \u0026 {pilotB}\\n\");\n",
                                  "py":  "pilot_a, pilot_b = \"Ada\", \"Grace\"\nprint(f\"{\u0027true\u0027 if pilot_a \u003c pilot_b else \u0027false\u0027} {pilot_a} \u0026 {pilot_b}\\n\", end=\"\")\n"
                              },
    "tokens-kw/char-min":  {
                               "title":  "Explicit char binding",
                               "ouro":  "node main\n    char letterGrade := \u0027A\u0027\n    letterGrade -\u003e Print\nend\n",
                               "output":  "A",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() { char letterGrade = \u0027A\u0027; std::cout \u003c\u003c letterGrade; }\n",
                               "cs":  "char letterGrade = \u0027A\u0027; System.Console.Write(letterGrade);\n",
                               "py":  "letter_grade = \u0027A\u0027\nprint(letter_grade, end=\"\")\n"
                           },
    "tokens-kw/char-real":  {
                                "title":  "Grid cells formatted with char escapes",
                                "ouro":  "node main\n    char markX := \u0027X\u0027\n    char colTab := \u0027\\t\u0027\n    char markO := \u0027O\u0027\n    char rowEnd := \u0027\\n\u0027\n    [markX, colTab, markO, rowEnd] -\u003c Print\nend\n",
                                "output":  "X\tO\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() {\n    char markX = \u0027X\u0027, colTab = \u0027\\t\u0027, markO = \u0027O\u0027, rowEnd = \u0027\\n\u0027;\n    std::cout \u003c\u003c markX \u003c\u003c colTab \u003c\u003c markO \u003c\u003c rowEnd;\n}\n",
                                "cs":  "char markX = \u0027X\u0027, colTab = \u0027\\t\u0027, markO = \u0027O\u0027, rowEnd = \u0027\\n\u0027;\nSystem.Console.Write($\"{markX}{colTab}{markO}{rowEnd}\");\n",
                                "py":  "mark_x, col_tab, mark_o, row_end = \u0027X\u0027, \u0027\\t\u0027, \u0027O\u0027, \u0027\\n\u0027\nprint(f\"{mark_x}{col_tab}{mark_o}{row_end}\", end=\"\")\n"
                            },
    "tokens-op/coloneq-min":  {
                                  "title":  "Mutable declaration with :=",
                                  "ouro":  "node main\n    apples := 6\n    apples -\u003e Print\nend\n",
                                  "output":  "6",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nint main() { long long apples = 6; std::cout \u003c\u003c apples; }\n",
                                  "cs":  "long apples = 6; System.Console.Write(apples);\n",
                                  "py":  "apples = 6\nprint(apples, end=\"\")\n"
                              },
    "tokens-op/coloneq-real":  {
                                   "title":  "Bakery order tally declared mutable",
                                   "ouro":  "node main\n    loafTotal := 240\n    loafTotal = loafTotal + 60\n    [\"Order: \", loafTotal, \" cents\\n\"] -\u003c Print\nend\n",
                                   "output":  "Order: 300 cents\n",
                                   "exit":  0,
                                   "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long loafTotal = 240;\n    loafTotal += 60;\n    std::cout \u003c\u003c \"Order: \" \u003c\u003c loafTotal \u003c\u003c \" cents\\n\";\n}\n",
                                   "cs":  "long loafTotal = 240;\nloafTotal += 60;\nSystem.Console.Write($\"Order: {loafTotal} cents\\n\");\n",
                                   "py":  "loaf_total = 240\nloaf_total += 60\nprint(f\"Order: {loaf_total} cents\\n\", end=\"\")\n"
                               },
    "tokens-op/eqcolon-min":  {
                                  "title":  "Immutable declaration with =:",
                                  "ouro":  "node main\n    piApprox =: 3.14159\n    piApprox -\u003e Print\nend\n",
                                  "output":  "3.14159",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nint main() { const double piApprox = 3.14159; std::cout \u003c\u003c piApprox; }\n",
                                  "cs":  "const double piApprox = 3.14159; System.Console.Write(piApprox);\n",
                                  "py":  "PI_APPROX = 3.14159\nprint(PI_APPROX, end=\"\")\n"
                              },
    "tokens-op/eqcolon-real":  {
                                   "title":  "Flight seat capacity constant",
                                   "ouro":  "node main\n    cabinSeats =: 180\n    booked := 142\n    openSeats := cabinSeats - booked\n    [\"Open seats: \", openSeats, \"\\n\"] -\u003c Print\nend\n",
                                   "output":  "Open seats: 38\n",
                                   "exit":  0,
                                   "cpp":  "#include \u003ciostream\u003e\nint main() {\n    const long long cabinSeats = 180;\n    long long booked = 142;\n    long long openSeats = cabinSeats - booked;\n    std::cout \u003c\u003c \"Open seats: \" \u003c\u003c openSeats \u003c\u003c \"\\n\";\n}\n",
                                   "cs":  "const long cabinSeats = 180;\nlong booked = 142;\nlong openSeats = cabinSeats - booked;\nSystem.Console.Write($\"Open seats: {openSeats}\\n\");\n",
                                   "py":  "CABIN_SEATS = 180\nbooked = 142\nopen_seats = CABIN_SEATS - booked\nprint(f\"Open seats: {open_seats}\\n\", end=\"\")\n"
                               },
    "tokens-op/assign-min":  {
                                 "title":  "Reassigning a mutable binding with =",
                                 "ouro":  "node main\n    counter := 1\n    counter = 9\n    counter -\u003e Print\nend\n",
                                 "output":  "9",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nint main() { long long counter = 1; counter = 9; std::cout \u003c\u003c counter; }\n",
                                 "cs":  "long counter = 1; counter = 9; System.Console.Write(counter);\n",
                                 "py":  "counter = 1\ncounter = 9\nprint(counter, end=\"\")\n"
                             },
    "tokens-op/assign-real":  {
                                  "title":  "Delivery truck fuel log updates",
                                  "ouro":  "node main\n    dieselLiters := 50\n    dieselLiters = dieselLiters - 18\n    dieselLiters = dieselLiters + 10\n    [\"Diesel: \", dieselLiters, \" L\\n\"] -\u003c Print\nend\n",
                                  "output":  "Diesel: 42 L\n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long dieselLiters = 50;\n    dieselLiters -= 18;\n    dieselLiters += 10;\n    std::cout \u003c\u003c \"Diesel: \" \u003c\u003c dieselLiters \u003c\u003c \" L\\n\";\n}\n",
                                  "cs":  "long dieselLiters = 50;\ndieselLiters -= 18;\ndieselLiters += 10;\nSystem.Console.Write($\"Diesel: {dieselLiters} L\\n\");\n",
                                  "py":  "diesel_liters = 50\ndiesel_liters -= 18\ndiesel_liters += 10\nprint(f\"Diesel: {diesel_liters} L\\n\", end=\"\")\n"
                              },
    "tokens-op/arrow-min":  {
                                "title":  "Single value feed with -\u003e",
                                "ouro":  "node main\n    77 -\u003e Print\nend\n",
                                "output":  "77",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c 77; }\n",
                                "cs":  "System.Console.Write(77);\n",
                                "py":  "print(77, end=\"\")\n"
                            },
    "tokens-op/arrow-real":  {
                                 "title":  "Survey distance conversion node via -\u003e",
                                 "ouro":  "node KmToMeters In[km] Out[meters]\n    meters := km * 1000\nend\n\nnode main\n    spanM := 3 -\u003e KmToMeters\n    [spanM, \"m\\n\"] -\u003c Print\nend\n",
                                 "output":  "3000m\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nlong long kmToMeters(long long km) { return km * 1000; }\nint main() { std::cout \u003c\u003c kmToMeters(3) \u003c\u003c \"m\\n\"; }\n",
                                 "cs":  "long KmToMeters(long km) =\u003e km * 1000;\nSystem.Console.Write($\"{KmToMeters(3)}m\\n\");\n",
                                 "py":  "def km_to_meters(km):\n    return km * 1000\nprint(f\"{km_to_meters(3)}m\\n\", end=\"\")\n"
                             },
    "tokens-op/arrowfrom-min":  {
                                    "title":  "Single take-out with \u003c-",
                                    "ouro":  "node RollSeed Out[seedVal]\n    seedVal := 19\nend\n\nnode main\n    picked := 0\n    picked \u003c- RollSeed\n    picked -\u003e Print\nend\n",
                                    "output":  "19",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\nlong long rollSeed() { return 19; }\nint main() { long long picked = rollSeed(); std::cout \u003c\u003c picked; }\n",
                                    "cs":  "long RollSeed() =\u003e 19;\nlong picked = RollSeed();\nSystem.Console.Write(picked);\n",
                                    "py":  "def roll_seed():\n    return 19\npicked = roll_seed()\nprint(picked, end=\"\")\n"
                                },
    "tokens-op/arrowfrom-real":  {
                                     "title":  "Take-out and guard assign using \u003c-",
                                     "ouro":  "node DefaultBadge Out[tag]\n    tag := \"GUEST\"\nend\n\nnode main\n    badge := \"\"\n    badge \u003c- DefaultBadge\n    tempC := 39\n    triage := \"NORMAL\"\n    triage -[ tempC \u003e 38 \u003c- \"FEVER\" | true \u003c- badge ]\n    [\"Triage: \", triage, \"\\n\"] -\u003c Print\nend\n",
                                     "output":  "Triage: FEVER\n",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nstd::string defaultBadge() { return \"GUEST\"; }\nint main() {\n    std::string badge = defaultBadge();\n    long long tempC = 39;\n    std::string triage = tempC \u003e 38 ? \"FEVER\" : badge;\n    std::cout \u003c\u003c \"Triage: \" \u003c\u003c triage \u003c\u003c \"\\n\";\n}\n",
                                     "cs":  "string DefaultBadge() =\u003e \"GUEST\";\nstring badge = DefaultBadge();\nlong tempC = 39;\nstring triage = tempC \u003e 38 ? \"FEVER\" : badge;\nSystem.Console.Write($\"Triage: {triage}\\n\");\n",
                                     "py":  "def default_badge():\n    return \"GUEST\"\nbadge = default_badge()\ntemp_c = 39\ntriage = \"FEVER\" if temp_c \u003e 38 else badge\nprint(f\"Triage: {triage}\\n\", end=\"\")\n"
                                 },
    "tokens-op/forkin-min":  {
                                 "title":  "Multi-value feed with -\u003c",
                                 "ouro":  "node main\n    [12, 8] -\u003c Print\nend\n",
                                 "output":  "128",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c 12 \u003c\u003c 8; }\n",
                                 "cs":  "System.Console.Write($\"{12}{8}\");\n",
                                 "py":  "print(f\"{12}{8}\", end=\"\")\n"
                             },
    "tokens-op/forkin-real":  {
                                  "title":  "Hardware invoice line total via -\u003c",
                                  "ouro":  "node CalcLineTotal In[unitCents, qty] Out[lineCents]\n    lineCents := unitCents * qty\nend\n\nnode main\n    unitCents := 75\n    qty := 6\n    dueCents := [unitCents, qty] -\u003c CalcLineTotal\n    [\"Line total: \", dueCents, \" cents\\n\"] -\u003c Print\nend\n",
                                  "output":  "Line total: 450 cents\n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nlong long calcLineTotal(long long unitCents, long long qty) { return unitCents * qty; }\nint main() {\n    long long dueCents = calcLineTotal(75, 6);\n    std::cout \u003c\u003c \"Line total: \" \u003c\u003c dueCents \u003c\u003c \" cents\\n\";\n}\n",
                                  "cs":  "long CalcLineTotal(long unitCents, long qty) =\u003e unitCents * qty;\nlong dueCents = CalcLineTotal(75, 6);\nSystem.Console.Write($\"Line total: {dueCents} cents\\n\");\n",
                                  "py":  "def calc_line_total(unit_cents, qty):\n    return unit_cents * qty\ndue_cents = calc_line_total(75, 6)\nprint(f\"Line total: {due_cents} cents\\n\", end=\"\")\n"
                              },
    "tokens-op/forkout-min":  {
                                  "title":  "Fork-out multiple outputs with \u003e-",
                                  "ouro":  "node SplitPair Out[leftHalf, rightHalf]\n    leftHalf := \"L\"\n    rightHalf := \"R\"\nend\n\nnode main\n    lhs := \"\"\n    rhs := \"\"\n    SplitPair \u003e- [lhs, rhs]\n    [lhs, \"-\", rhs] -\u003c Print\nend\n",
                                  "output":  "L-R",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\n#include \u003cutility\u003e\nstd::pair\u003cstd::string, std::string\u003e splitPair() { return {\"L\", \"R\"}; }\nint main() {\n    auto [lhs, rhs] = splitPair();\n    std::cout \u003c\u003c lhs \u003c\u003c \"-\" \u003c\u003c rhs;\n}\n",
                                  "cs":  "(string, string) SplitPair() =\u003e (\"L\", \"R\");\nvar (lhs, rhs) = SplitPair();\nSystem.Console.Write($\"{lhs}-{rhs}\");\n",
                                  "py":  "def split_pair():\n    return \"L\", \"R\"\nlhs, rhs = split_pair()\nprint(f\"{lhs}-{rhs}\", end=\"\")\n"
                              },
    "tokens-op/forkout-real":  {
                                   "title":  "Tournament bracket stats via \u003e-",
                                   "ouro":  "node CalcStats Out[lowPts, highPts, avgPts]\n    lowPts := 12\n    highPts := 98\n    avgPts := (12 + 98) / 2\nend\n\nnode main\n    lo := 0\n    hi := 0\n    av := 0\n    CalcStats \u003e- [lo, hi, av]\n    [\"Min=\", lo, \" Max=\", hi, \" Avg=\", av, \"\\n\"] -\u003c Print\nend\n",
                                   "output":  "Min=12 Max=98 Avg=55\n",
                                   "exit":  0,
                                   "cpp":  "#include \u003ciostream\u003e\n#include \u003ctuple\u003e\nstd::tuple\u003clong long, long long, long long\u003e calcStats() { return {12, 98, (12 + 98) / 2}; }\nint main() {\n    auto [lo, hi, av] = calcStats();\n    std::cout \u003c\u003c \"Min=\" \u003c\u003c lo \u003c\u003c \" Max=\" \u003c\u003c hi \u003c\u003c \" Avg=\" \u003c\u003c av \u003c\u003c \"\\n\";\n}\n",
                                   "cs":  "(long, long, long) CalcStats() =\u003e (12, 98, (12 + 98) / 2);\nvar (lo, hi, av) = CalcStats();\nSystem.Console.Write($\"Min={lo} Max={hi} Avg={av}\\n\");\n",
                                   "py":  "def calc_stats():\n    return 12, 98, (12 + 98) // 2\nlo, hi, av = calc_stats()\nprint(f\"Min={lo} Max={hi} Avg={av}\\n\", end=\"\")\n"
                               },
    "tokens-op/iterfeed-min":  {
                                   "title":  "Range feed with ~\u003e",
                                   "ouro":  "node main\n    1..4 ~\u003e Print\nend\n",
                                   "output":  "123",
                                   "exit":  0,
                                   "cpp":  "#include \u003ciostream\u003e\nint main() {\n    for (long long i = 1; i \u003c 4; ++i) std::cout \u003c\u003c i;\n}\n",
                                   "cs":  "for (long i = 1; i \u003c 4; i++) System.Console.Write(i);\n",
                                   "py":  "for i in range(1, 4):\n    print(i, end=\"\")\n"
                               },
    "tokens-op/iterfeed-real":  {
                                    "title":  "Greenhouse temperature log via ~\u003e",
                                    "ouro":  "node LogReading In[degC]\n    [degC, \"C \"] -\u003c Print\nend\n\nnode main\n    readings := [19, 22, 20]\n    readings ~\u003e LogReading\n    \"\\n\" -\u003e Print\nend\n",
                                    "output":  "19C 22C 20C \n",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nvoid logReading(long long degC) { std::cout \u003c\u003c degC \u003c\u003c \"C \"; }\nint main() {\n    std::vector\u003clong long\u003e readings{19, 22, 20};\n    for (auto r : readings) logReading(r);\n    std::cout \u003c\u003c \"\\n\";\n}\n",
                                    "cs":  "void LogReading(long degC) =\u003e System.Console.Write($\"{degC}C \");\nlong[] readings = [19, 22, 20];\nforeach (var r in readings) LogReading(r);\nSystem.Console.Write(\"\\n\");\n",
                                    "py":  "def log_reading(deg_c):\n    print(f\"{deg_c}C \", end=\"\")\nreadings = [19, 22, 20]\nfor r in readings:\n    log_reading(r)\nprint(\"\\n\", end=\"\")\n"
                                },
    "tokens-op/itertake-min":  {
                                   "title":  "Refilling an array slot-by-slot with \u003c~",
                                   "ouro":  "nextId := 100\n\nnode NextId Out[idVal]\n    nextId++\n    idVal := nextId\nend\n\nnode main\n    slots := [0, 0, 0]\n    slots \u003c~ NextId\n    slots -\u003e Print\nend\n",
                                   "output":  "Index 0 [101]\nIndex 1 [102]\nIndex 2 [103]\n",
                                   "exit":  0,
                                   "cpp":  "#include \u003carray\u003e\n#include \u003ciostream\u003e\nlong long nextId = 100;\nlong long genId() { nextId++; return nextId; }\nint main() {\n    std::array\u003clong long, 3\u003e slots{0, 0, 0};\n    for (size_t i = 0; i \u003c slots.size(); ++i) slots[i] = genId();\n    for (size_t i = 0; i \u003c slots.size(); ++i)\n        std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\" \u003c\u003c slots[i] \u003c\u003c \"]\\n\";\n}\n",
                                   "cs":  "long nextId = 100;\nlong NextId() { nextId++; return nextId; }\nlong[] slots = [0, 0, 0];\nfor (int i = 0; i \u003c slots.Length; i++) slots[i] = NextId();\nfor (int i = 0; i \u003c slots.Length; i++)\n    System.Console.Write($\"Index {i} [{slots[i]}]\\n\");\n",
                                   "py":  "next_id = 100\ndef gen_id():\n    global next_id\n    next_id += 1\n    return next_id\nslots = [gen_id() for _ in range(3)]\nfor i, v in enumerate(slots):\n    print(f\"Index {i} [{v}]\\n\", end=\"\")\n"
                               },
    "tokens-op/itertake-real":  {
                                    "title":  "Appending alerts into a list with \u003c~",
                                    "ouro":  "seq := 0\n\nnode EmitAlert Out[msg]\n    seq++\n    msg := \"\"\n    msg -[ seq == 1 \u003c- \"DISK_WARN\" | true \u003c- \"FAN_HIGH\" ]\nend\n\nnode main\n    alerts := string List[]\n    alerts \u003c~ EmitAlert\n    alerts \u003c~ EmitAlert\n    alerts -\u003e Print\nend\n",
                                    "output":  "Index 0 [DISK_WARN]\nIndex 1 [FAN_HIGH]\n",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\n#include \u003cvector\u003e\nlong long seq = 0;\nstd::string emitAlert() { seq++; return seq == 1 ? \"DISK_WARN\" : \"FAN_HIGH\"; }\nint main() {\n    std::vector\u003cstd::string\u003e alerts;\n    alerts.push_back(emitAlert());\n    alerts.push_back(emitAlert());\n    for (size_t i = 0; i \u003c alerts.size(); ++i)\n        std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\" \u003c\u003c alerts[i] \u003c\u003c \"]\\n\";\n}\n",
                                    "cs":  "using System.Collections.Generic;\nlong seq = 0;\nstring EmitAlert() { seq++; return seq == 1 ? \"DISK_WARN\" : \"FAN_HIGH\"; }\nvar alerts = new List\u003cstring\u003e { EmitAlert(), EmitAlert() };\nfor (int i = 0; i \u003c alerts.Count; i++)\n    System.Console.Write($\"Index {i} [{alerts[i]}]\\n\");\n",
                                    "py":  "seq = 0\ndef emit_alert():\n    global seq\n    seq += 1\n    return \"DISK_WARN\" if seq == 1 else \"FAN_HIGH\"\nalerts = [emit_alert(), emit_alert()]\nfor i, v in enumerate(alerts):\n    print(f\"Index {i} [{v}]\\n\", end=\"\")\n"
                                },
    "tokens-op/iterforkout-min":  {
                                      "title":  "Scatter multi-out node into arrays with \u003e~",
                                      "ouro":  "stepN := 0\n\nnode EmitCoord Out[cx, cy]\n    stepN++\n    cx := stepN * 10\n    cy := stepN * 20\nend\n\nnode ShowPt In[px, py]\n    [\"(\", px, \",\", py, \") \"] -\u003c Print\nend\n\nnode main\n    xs := [0, 0]\n    ys := [0, 0]\n    EmitCoord \u003e~ [xs, ys]\n    [xs, ys] ~\u003c ShowPt\nend\n",
                                      "output":  "(10,20) (20,40) ",
                                      "exit":  0,
                                      "cpp":  "#include \u003carray\u003e\n#include \u003ciostream\u003e\n#include \u003cutility\u003e\nlong long stepN = 0;\nstd::pair\u003clong long, long long\u003e emitCoord() { stepN++; return {stepN * 10, stepN * 20}; }\nint main() {\n    std::array\u003clong long, 2\u003e xs{}, ys{};\n    for (size_t i = 0; i \u003c 2; ++i) {\n        auto [x, y] = emitCoord();\n        xs[i] = x; ys[i] = y;\n    }\n    for (size_t i = 0; i \u003c 2; ++i) std::cout \u003c\u003c \"(\" \u003c\u003c xs[i] \u003c\u003c \",\" \u003c\u003c ys[i] \u003c\u003c \") \";\n}\n",
                                      "cs":  "long stepN = 0;\n(long, long) EmitCoord() { stepN++; return (stepN * 10, stepN * 20); }\nlong[] xs = new long[2], ys = new long[2];\nfor (int i = 0; i \u003c 2; i++) (xs[i], ys[i]) = EmitCoord();\nfor (int i = 0; i \u003c 2; i++) System.Console.Write($\"({xs[i]},{ys[i]}) \");\n",
                                      "py":  "step_n = 0\ndef emit_coord():\n    global step_n\n    step_n += 1\n    return step_n * 10, step_n * 20\nxs, ys = [0, 0], [0, 0]\nfor i in range(2):\n    xs[i], ys[i] = emit_coord()\nfor x, y in zip(xs, ys):\n    print(f\"({x},{y}) \", end=\"\")\n"
                                  },
    "tokens-op/iterforkout-real":  {
                                       "title":  "Scatter audit events into parallel lists with \u003e~",
                                       "ouro":  "evNum := 0\n\nnode NextLogRow Out[stamp, httpCode]\n    evNum++\n    stamp := \"\"\n    stamp -[ evNum == 1 \u003c- \"10:01\" | true \u003c- \"10:02\" ]\n    httpCode := 200 + evNum\nend\n\nnode main\n    stamps := string List[]\n    codes := Int64 List[]\n    NextLogRow \u003e~ [stamps, codes]\n    NextLogRow \u003e~ [stamps, codes]\n    [stamps, codes] ~\u003c Print\nend\n",
                                       "output":  "10:0120110:02202",
                                       "exit":  0,
                                       "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\n#include \u003cutility\u003e\n#include \u003cvector\u003e\nlong long evNum = 0;\nstd::pair\u003cstd::string, long long\u003e nextLogRow() {\n    evNum++;\n    return {evNum == 1 ? \"10:01\" : \"10:02\", 200 + evNum};\n}\nint main() {\n    std::vector\u003cstd::string\u003e stamps; std::vector\u003clong long\u003e codes;\n    for (int i = 0; i \u003c 2; ++i) { auto [s, c] = nextLogRow(); stamps.push_back(s); codes.push_back(c); }\n    for (size_t i = 0; i \u003c stamps.size(); ++i) std::cout \u003c\u003c stamps[i] \u003c\u003c codes[i];\n}\n",
                                       "cs":  "using System.Collections.Generic;\nlong evNum = 0;\n(string, long) NextLogRow() { evNum++; return (evNum == 1 ? \"10:01\" : \"10:02\", 200 + evNum); }\nvar stamps = new List\u003cstring\u003e(); var codes = new List\u003clong\u003e();\nfor (int i = 0; i \u003c 2; i++) { var (s, c) = NextLogRow(); stamps.Add(s); codes.Add(c); }\nfor (int i = 0; i \u003c stamps.Count; i++) System.Console.Write($\"{stamps[i]}{codes[i]}\");\n",
                                       "py":  "ev_num = 0\ndef next_log_row():\n    global ev_num\n    ev_num += 1\n    return (\"10:01\" if ev_num == 1 else \"10:02\"), 200 + ev_num\nstamps, codes = [], []\nfor _ in range(2):\n    s, c = next_log_row()\n    stamps.append(s); codes.append(c)\nfor s, c in zip(stamps, codes):\n    print(f\"{s}{c}\", end=\"\")\n"
                                   },
    "tokens-op/iterforkin-min":  {
                                     "title":  "Zip-feed two arrays into Print with ~\u003c",
                                     "ouro":  "node main\n    widths := [3, 5]\n    heights := [4, 6]\n    [widths, heights] ~\u003c Print\nend\n",
                                     "output":  "3456",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003clong long\u003e widths{3, 5}, heights{4, 6};\n    for (size_t i = 0; i \u003c widths.size(); ++i) std::cout \u003c\u003c widths[i] \u003c\u003c heights[i];\n}\n",
                                     "cs":  "long[] widths = [3, 5], heights = [4, 6];\nfor (int i = 0; i \u003c widths.Length; i++) System.Console.Write($\"{widths[i]}{heights[i]}\");\n",
                                     "py":  "for w, h in zip([3, 5], [4, 6]):\n    print(f\"{w}{h}\", end=\"\")\n"
                                 },
    "tokens-op/iterforkin-real":  {
                                      "title":  "Cart line-item calculator via ~\u003c",
                                      "ouro":  "node PrintLineAmount In[priceCents, qty]\n    lineSum := priceCents * qty\n    [\"$\", lineSum / 100, \" \"] -\u003c Print\nend\n\nnode main\n    prices := [500, 1200, 300]\n    quantities := [2, 1, 4]\n    [prices, quantities] ~\u003c PrintLineAmount\n    \"\\n\" -\u003e Print\nend\n",
                                      "output":  "$10 $12 $12 \n",
                                      "exit":  0,
                                      "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nvoid printLineAmount(long long priceCents, long long qty) {\n    std::cout \u003c\u003c \"$\" \u003c\u003c (priceCents * qty) / 100 \u003c\u003c \" \";\n}\nint main() {\n    std::vector\u003clong long\u003e prices{500, 1200, 300}, quantities{2, 1, 4};\n    for (size_t i = 0; i \u003c prices.size(); ++i) printLineAmount(prices[i], quantities[i]);\n    std::cout \u003c\u003c \"\\n\";\n}\n",
                                      "cs":  "void PrintLineAmount(long priceCents, long qty) =\u003e System.Console.Write($\"${(priceCents * qty) / 100} \");\nlong[] prices = [500, 1200, 300], quantities = [2, 1, 4];\nfor (int i = 0; i \u003c prices.Length; i++) PrintLineAmount(prices[i], quantities[i]);\nSystem.Console.Write(\"\\n\");\n",
                                      "py":  "for p, q in zip([500, 1200, 300], [2, 1, 4]):\n    print(f\"${(p * q) // 100} \", end=\"\")\nprint(\"\\n\", end=\"\")\n"
                                  },
    "tokens-op/plus-min":  {
                               "title":  "Addition with +",
                               "ouro":  "node main\n    (14 + 29) -\u003e Print\nend\n",
                               "output":  "43",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c (14 + 29); }\n",
                               "cs":  "System.Console.Write(14 + 29);\n",
                               "py":  "print(14 + 29, end=\"\")\n"
                           },
    "tokens-op/plus-real":  {
                                "title":  "Harbor manifest string and numeric +",
                                "ouro":  "node main\n    vesselCode := \"MV-42\"\n    cargoTons := 1200\n    ballastTons := 350\n    [\"Ship-\" + vesselCode, \": \", cargoTons + ballastTons, \"t\\n\"] -\u003c Print\nend\n",
                                "output":  "Ship-MV-42: 1550t\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    std::string vesselCode = \"MV-42\";\n    long long cargoTons = 1200, ballastTons = 350;\n    std::cout \u003c\u003c (\"Ship-\" + vesselCode) \u003c\u003c \": \" \u003c\u003c (cargoTons + ballastTons) \u003c\u003c \"t\\n\";\n}\n",
                                "cs":  "string vesselCode = \"MV-42\";\nlong cargoTons = 1200, ballastTons = 350;\nSystem.Console.Write($\"{\"Ship-\" + vesselCode}: {cargoTons + ballastTons}t\\n\");\n",
                                "py":  "vessel_code = \"MV-42\"\ncargo_tons, ballast_tons = 1200, 350\nprint(f\"{\u0027Ship-\u0027 + vessel_code}: {cargo_tons + ballast_tons}t\\n\", end=\"\")\n"
                            },
    "tokens-op/minus-min":  {
                                "title":  "Subtraction with -",
                                "ouro":  "node main\n    (100 - 37) -\u003e Print\nend\n",
                                "output":  "63",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c (100 - 37); }\n",
                                "cs":  "System.Console.Write(100 - 37);\n",
                                "py":  "print(100 - 37, end=\"\")\n"
                            },
    "tokens-op/minus-real":  {
                                 "title":  "Diver depth delta with unary and binary -",
                                 "ouro":  "node main\n    reefDepth := 28\n    signedDepth := -reefDepth\n    targetDepth := -45\n    climbNeeded := signedDepth - targetDepth\n    [\"Depth \", signedDepth, \"m delta \", climbNeeded, \"m\\n\"] -\u003c Print\nend\n",
                                 "output":  "Depth -28m delta 17m\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long reefDepth = 28;\n    long long signedDepth = -reefDepth;\n    long long targetDepth = -45;\n    long long climbNeeded = signedDepth - targetDepth;\n    std::cout \u003c\u003c \"Depth \" \u003c\u003c signedDepth \u003c\u003c \"m delta \" \u003c\u003c climbNeeded \u003c\u003c \"m\\n\";\n}\n",
                                 "cs":  "long reefDepth = 28, signedDepth = -reefDepth, targetDepth = -45;\nlong climbNeeded = signedDepth - targetDepth;\nSystem.Console.Write($\"Depth {signedDepth}m delta {climbNeeded}m\\n\");\n",
                                 "py":  "reef_depth = 28\nsigned_depth = -reef_depth\ntarget_depth = -45\nclimb_needed = signed_depth - target_depth\nprint(f\"Depth {signed_depth}m delta {climb_needed}m\\n\", end=\"\")\n"
                             },
    "tokens-op/star-min":  {
                               "title":  "Multiplication with *",
                               "ouro":  "node main\n    (9 * 7) -\u003e Print\nend\n",
                               "output":  "63",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c (9 * 7); }\n",
                               "cs":  "System.Console.Write(9 * 7);\n",
                               "py":  "print(9 * 7, end=\"\")\n"
                           },
    "tokens-op/star-real":  {
                                "title":  "Audio buffer sample count",
                                "ouro":  "node main\n    sampleHz := 48000\n    clipSecs := 3\n    channels := 2\n    totalSamples := sampleHz * clipSecs * channels\n    [\"Samples: \", totalSamples, \"\\n\"] -\u003c Print\nend\n",
                                "output":  "Samples: 288000\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long totalSamples = 48000LL * 3 * 2;\n    std::cout \u003c\u003c \"Samples: \" \u003c\u003c totalSamples \u003c\u003c \"\\n\";\n}\n",
                                "cs":  "long totalSamples = 48000L * 3 * 2;\nSystem.Console.Write($\"Samples: {totalSamples}\\n\");\n",
                                "py":  "total_samples = 48000 * 3 * 2\nprint(f\"Samples: {total_samples}\\n\", end=\"\")\n"
                            },
    "tokens-op/slash-min":  {
                                "title":  "Truncating integer division with /",
                                "ouro":  "node main\n    (47 / 5) -\u003e Print\nend\n",
                                "output":  "9",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c (47 / 5); }\n",
                                "cs":  "System.Console.Write(47 / 5);\n",
                                "py":  "print(47 // 5, end=\"\")\n"
                            },
    "tokens-op/slash-real":  {
                                 "title":  "Bill split and zero-divisor safety",
                                 "ouro":  "node main\n    billCents := 850\n    diners := 4\n    zeroDiners := 0\n    [(billCents / diners), \" / \", (billCents / zeroDiners), \"\\n\"] -\u003c Print\nend\n",
                                 "output":  "212 / 0\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nlong long safeDiv(long long a, long long b) { return b == 0 ? 0 : a / b; }\nint main() {\n    std::cout \u003c\u003c safeDiv(850, 4) \u003c\u003c \" / \" \u003c\u003c safeDiv(850, 0) \u003c\u003c \"\\n\";\n}\n",
                                 "cs":  "long SafeDiv(long a, long b) =\u003e b == 0 ? 0 : a / b;\nSystem.Console.Write($\"{SafeDiv(850, 4)} / {SafeDiv(850, 0)}\\n\");\n",
                                 "py":  "def safe_div(a, b):\n    return 0 if b == 0 else int(a / b)\nprint(f\"{safe_div(850, 4)} / {safe_div(850, 0)}\\n\", end=\"\")\n"
                             },
    "tokens-op/percent-min":  {
                                  "title":  "Remainder with %",
                                  "ouro":  "node main\n    (29 % 6) -\u003e Print\nend\n",
                                  "output":  "5",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c (29 % 6); }\n",
                                  "cs":  "System.Console.Write(29 % 6);\n",
                                  "py":  "print(29 % 6, end=\"\")\n"
                              },
    "tokens-op/percent-real":  {
                                   "title":  "24-hour to 12-hour wrap and zero modulo",
                                   "ouro":  "node main\n    hour24 := 17\n    hour12 := hour24 % 12\n    safeZero := 17 % 0\n    [hour12, \"h (safe \", safeZero, \")\\n\"] -\u003c Print\nend\n",
                                   "output":  "5h (safe 0)\n",
                                   "exit":  0,
                                   "cpp":  "#include \u003ciostream\u003e\nlong long safeMod(long long a, long long b) { return b == 0 ? 0 : a % b; }\nint main() {\n    std::cout \u003c\u003c safeMod(17, 12) \u003c\u003c \"h (safe \" \u003c\u003c safeMod(17, 0) \u003c\u003c \")\\n\";\n}\n",
                                   "cs":  "long SafeMod(long a, long b) =\u003e b == 0 ? 0 : a % b;\nSystem.Console.Write($\"{SafeMod(17, 12)}h (safe {SafeMod(17, 0)})\\n\");\n",
                                   "py":  "def safe_mod(a, b):\n    return 0 if b == 0 else a % b\nprint(f\"{safe_mod(17, 12)}h (safe {safe_mod(17, 0)})\\n\", end=\"\")\n"
                               },
    "tokens-op/pow-min":  {
                              "title":  "Exponentiation with **",
                              "ouro":  "node main\n    (2 ** 8) -\u003e Print\nend\n",
                              "output":  "256",
                              "exit":  0,
                              "cpp":  "#include \u003ccmath\u003e\n#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c static_cast\u003clong long\u003e(std::pow(2, 8)); }\n",
                              "cs":  "System.Console.Write((long)System.Math.Pow(2, 8));\n",
                              "py":  "print(2 ** 8, end=\"\")\n"
                          },
    "tokens-op/pow-real":  {
                               "title":  "Right-associative power tower",
                               "ouro":  "node main\n    rightAssoc := 2 ** 3 ** 2\n    leftGroup := (2 ** 3) ** 2\n    [rightAssoc, \" vs \", leftGroup, \"\\n\"] -\u003c Print\nend\n",
                               "output":  "512 vs 64\n",
                               "exit":  0,
                               "cpp":  "#include \u003ccmath\u003e\n#include \u003ciostream\u003e\nint main() {\n    long long rightAssoc = static_cast\u003clong long\u003e(std::pow(2, std::pow(3, 2)));\n    long long leftGroup = static_cast\u003clong long\u003e(std::pow(std::pow(2, 3), 2));\n    std::cout \u003c\u003c rightAssoc \u003c\u003c \" vs \" \u003c\u003c leftGroup \u003c\u003c \"\\n\";\n}\n",
                               "cs":  "long rightAssoc = (long)System.Math.Pow(2, System.Math.Pow(3, 2));\nlong leftGroup = (long)System.Math.Pow(System.Math.Pow(2, 3), 2);\nSystem.Console.Write($\"{rightAssoc} vs {leftGroup}\\n\");\n",
                               "py":  "right_assoc = 2 ** 3 ** 2\nleft_group = (2 ** 3) ** 2\nprint(f\"{right_assoc} vs {left_group}\\n\", end=\"\")\n"
                           },
    "tokens-op/inc-min":  {
                              "title":  "Increment statement with ++",
                              "ouro":  "node main\n    stepNum := 0\n    stepNum++\n    stepNum -\u003e Print\nend\n",
                              "output":  "1",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() { long long stepNum = 0; stepNum++; std::cout \u003c\u003c stepNum; }\n",
                              "cs":  "long stepNum = 0; stepNum++; System.Console.Write(stepNum);\n",
                              "py":  "step_num = 0\nstep_num += 1\nprint(step_num, end=\"\")\n"
                          },
    "tokens-op/inc-real":  {
                               "title":  "Network retry loop using ++",
                               "ouro":  "node main\n    retries := 0\n    ~[ retries \u003c 3 ]~\u003e retries++\n    [\"Retries: \", retries, \"\\n\"] -\u003c Print\nend\n",
                               "output":  "Retries: 3\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long retries = 0;\n    while (retries \u003c 3) retries++;\n    std::cout \u003c\u003c \"Retries: \" \u003c\u003c retries \u003c\u003c \"\\n\";\n}\n",
                               "cs":  "long retries = 0;\nwhile (retries \u003c 3) retries++;\nSystem.Console.Write($\"Retries: {retries}\\n\");\n",
                               "py":  "retries = 0\nwhile retries \u003c 3:\n    retries += 1\nprint(f\"Retries: {retries}\\n\", end=\"\")\n"
                           },
    "tokens-op/dec-min":  {
                              "title":  "Decrement statement with --",
                              "ouro":  "node main\n    countdown := 5\n    countdown--\n    countdown -\u003e Print\nend\n",
                              "output":  "4",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() { long long countdown = 5; countdown--; std::cout \u003c\u003c countdown; }\n",
                              "cs":  "long countdown = 5; countdown--; System.Console.Write(countdown);\n",
                              "py":  "countdown = 5\ncountdown -= 1\nprint(countdown, end=\"\")\n"
                          },
    "tokens-op/dec-real":  {
                               "title":  "Launch stage drain loop using --",
                               "ouro":  "node main\n    stageTicks := 4\n    ~[ stageTicks \u003e 1 ]~\u003e stageTicks--\n    [\"Final stage: \", stageTicks, \"\\n\"] -\u003c Print\nend\n",
                               "output":  "Final stage: 1\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long stageTicks = 4;\n    while (stageTicks \u003e 1) stageTicks--;\n    std::cout \u003c\u003c \"Final stage: \" \u003c\u003c stageTicks \u003c\u003c \"\\n\";\n}\n",
                               "cs":  "long stageTicks = 4;\nwhile (stageTicks \u003e 1) stageTicks--;\nSystem.Console.Write($\"Final stage: {stageTicks}\\n\");\n",
                               "py":  "stage_ticks = 4\nwhile stage_ticks \u003e 1:\n    stage_ticks -= 1\nprint(f\"Final stage: {stage_ticks}\\n\", end=\"\")\n"
                           },
    "tokens-op/eq-min":  {
                             "title":  "Equality check with ==",
                             "ouro":  "node main\n    (12 == 12) -\u003e Print\nend\n",
                             "output":  "true",
                             "exit":  0,
                             "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c std::boolalpha \u003c\u003c (12 == 12); }\n",
                             "cs":  "System.Console.Write((12 == 12) ? \"true\" : \"false\");\n",
                             "py":  "print(\"true\" if (12 == 12) else \"false\", end=\"\")\n"
                         },
    "tokens-op/eq-real":  {
                              "title":  "Compass heading and PIN equality",
                              "ouro":  "node main\n    heading := \"NORTH\"\n    target := \"NORTH\"\n    pinOk := 4412 == 4412\n    [(heading == target), \" \", pinOk, \"\\n\"] -\u003c Print\nend\n",
                              "output":  "true true\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    std::string heading = \"NORTH\", target = \"NORTH\";\n    bool pinOk = 4412 == 4412;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c (heading == target) \u003c\u003c \" \" \u003c\u003c pinOk \u003c\u003c \"\\n\";\n}\n",
                              "cs":  "string heading = \"NORTH\", target = \"NORTH\";\nbool pinOk = 4412 == 4412;\nSystem.Console.Write($\"{(heading == target ? \"true\" : \"false\")} {(pinOk ? \"true\" : \"false\")}\\n\");\n",
                              "py":  "heading, target = \"NORTH\", \"NORTH\"\npin_ok = 4412 == 4412\nprint(f\"{\u0027true\u0027 if heading == target else \u0027false\u0027} {\u0027true\u0027 if pin_ok else \u0027false\u0027}\\n\", end=\"\")\n"
                          },
    "tokens-op/neq-min":  {
                              "title":  "Inequality check with !=",
                              "ouro":  "node main\n    (5 != 8) -\u003e Print\nend\n",
                              "output":  "true",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c std::boolalpha \u003c\u003c (5 != 8); }\n",
                              "cs":  "System.Console.Write((5 != 8) ? \"true\" : \"false\");\n",
                              "py":  "print(\"true\" if (5 != 8) else \"false\", end=\"\")\n"
                          },
    "tokens-op/neq-real":  {
                               "title":  "Sensor state change detection",
                               "ouro":  "node main\n    prevCode := 200\n    currCode := 503\n    changed := prevCode != currCode\n    [\"Changed: \", changed, \"\\n\"] -\u003c Print\nend\n",
                               "output":  "Changed: true\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long prevCode = 200, currCode = 503;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c \"Changed: \" \u003c\u003c (prevCode != currCode) \u003c\u003c \"\\n\";\n}\n",
                               "cs":  "long prevCode = 200, currCode = 503;\nSystem.Console.Write($\"Changed: {(prevCode != currCode ? \"true\" : \"false\")}\\n\");\n",
                               "py":  "prev_code, curr_code = 200, 503\nprint(f\"Changed: {\u0027true\u0027 if prev_code != curr_code else \u0027false\u0027}\\n\", end=\"\")\n"
                           },
    "tokens-op/lt-min":  {
                             "title":  "Less-than check with \u003c",
                             "ouro":  "node main\n    (3 \u003c 9) -\u003e Print\nend\n",
                             "output":  "true",
                             "exit":  0,
                             "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c std::boolalpha \u003c\u003c (3 \u003c 9); }\n",
                             "cs":  "System.Console.Write((3 \u003c 9) ? \"true\" : \"false\");\n",
                             "py":  "print(\"true\" if (3 \u003c 9) else \"false\", end=\"\")\n"
                         },
    "tokens-op/lt-real":  {
                              "title":  "Frost alert and ordinal string order",
                              "ouro":  "node main\n    ambientC := -2\n    frost := ambientC \u003c 0\n    alphaOrder := \"amber\" \u003c \"cobalt\"\n    [frost, \" \", alphaOrder, \"\\n\"] -\u003c Print\nend\n",
                              "output":  "true true\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    long long ambientC = -2;\n    bool frost = ambientC \u003c 0;\n    bool alphaOrder = std::string(\"amber\") \u003c std::string(\"cobalt\");\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c frost \u003c\u003c \" \" \u003c\u003c alphaOrder \u003c\u003c \"\\n\";\n}\n",
                              "cs":  "long ambientC = -2;\nbool frost = ambientC \u003c 0;\nbool alphaOrder = string.CompareOrdinal(\"amber\", \"cobalt\") \u003c 0;\nSystem.Console.Write($\"{(frost ? \"true\" : \"false\")} {(alphaOrder ? \"true\" : \"false\")}\\n\");\n",
                              "py":  "ambient_c = -2\nfrost = ambient_c \u003c 0\nalpha_order = \"amber\" \u003c \"cobalt\"\nprint(f\"{\u0027true\u0027 if frost else \u0027false\u0027} {\u0027true\u0027 if alpha_order else \u0027false\u0027}\\n\", end=\"\")\n"
                          },
    "tokens-op/gt-min":  {
                             "title":  "Greater-than check with \u003e",
                             "ouro":  "node main\n    (15 \u003e 4) -\u003e Print\nend\n",
                             "output":  "true",
                             "exit":  0,
                             "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c std::boolalpha \u003c\u003c (15 \u003e 4); }\n",
                             "cs":  "System.Console.Write((15 \u003e 4) ? \"true\" : \"false\");\n",
                             "py":  "print(\"true\" if (15 \u003e 4) else \"false\", end=\"\")\n"
                         },
    "tokens-op/gt-real":  {
                              "title":  "Auction reserve bid check",
                              "ouro":  "node main\n    bidCents := 9200\n    reserveCents := 8500\n    accepted := bidCents \u003e reserveCents\n    [\"Reserve met: \", accepted, \"\\n\"] -\u003c Print\nend\n",
                              "output":  "Reserve met: true\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long bidCents = 9200, reserveCents = 8500;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c \"Reserve met: \" \u003c\u003c (bidCents \u003e reserveCents) \u003c\u003c \"\\n\";\n}\n",
                              "cs":  "long bidCents = 9200, reserveCents = 8500;\nSystem.Console.Write($\"Reserve met: {(bidCents \u003e reserveCents ? \"true\" : \"false\")}\\n\");\n",
                              "py":  "bid_cents, reserve_cents = 9200, 8500\nprint(f\"Reserve met: {\u0027true\u0027 if bid_cents \u003e reserve_cents else \u0027false\u0027}\\n\", end=\"\")\n"
                          },
    "tokens-op/le-min":  {
                             "title":  "Less-than-or-equal check with \u003c=",
                             "ouro":  "node main\n    (10 \u003c= 10) -\u003e Print\nend\n",
                             "output":  "true",
                             "exit":  0,
                             "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c std::boolalpha \u003c\u003c (10 \u003c= 10); }\n",
                             "cs":  "System.Console.Write((10 \u003c= 10) ? \"true\" : \"false\");\n",
                             "py":  "print(\"true\" if (10 \u003c= 10) else \"false\", end=\"\")\n"
                         },
    "tokens-op/le-real":  {
                              "title":  "Carry-on bag weight gate",
                              "ouro":  "node main\n    bagKg := 11\n    maxBagKg := 10\n    fitsLimit := bagKg \u003c= maxBagKg\n    [\"Within limit: \", fitsLimit, \"\\n\"] -\u003c Print\nend\n",
                              "output":  "Within limit: false\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long bagKg = 11, maxBagKg = 10;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c \"Within limit: \" \u003c\u003c (bagKg \u003c= maxBagKg) \u003c\u003c \"\\n\";\n}\n",
                              "cs":  "long bagKg = 11, maxBagKg = 10;\nSystem.Console.Write($\"Within limit: {(bagKg \u003c= maxBagKg ? \"true\" : \"false\")}\\n\");\n",
                              "py":  "bag_kg, max_bag_kg = 11, 10\nprint(f\"Within limit: {\u0027true\u0027 if bag_kg \u003c= max_bag_kg else \u0027false\u0027}\\n\", end=\"\")\n"
                          },
    "tokens-op/ge-min":  {
                             "title":  "Greater-than-or-equal check with \u003e=",
                             "ouro":  "node main\n    (85 \u003e= 70) -\u003e Print\nend\n",
                             "output":  "true",
                             "exit":  0,
                             "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c std::boolalpha \u003c\u003c (85 \u003e= 70); }\n",
                             "cs":  "System.Console.Write((85 \u003e= 70) ? \"true\" : \"false\");\n",
                             "py":  "print(\"true\" if (85 \u003e= 70) else \"false\", end=\"\")\n"
                         },
    "tokens-op/ge-real":  {
                              "title":  "Drone preflight charge threshold",
                              "ouro":  "node main\n    cellPct := 74\n    minFlightPct := 70\n    readyToFly := cellPct \u003e= minFlightPct\n    [\"Preflight OK: \", readyToFly, \"\\n\"] -\u003c Print\nend\n",
                              "output":  "Preflight OK: true\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long cellPct = 74, minFlightPct = 70;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c \"Preflight OK: \" \u003c\u003c (cellPct \u003e= minFlightPct) \u003c\u003c \"\\n\";\n}\n",
                              "cs":  "long cellPct = 74, minFlightPct = 70;\nSystem.Console.Write($\"Preflight OK: {(cellPct \u003e= minFlightPct ? \"true\" : \"false\")}\\n\");\n",
                              "py":  "cell_pct, min_flight_pct = 74, 70\nprint(f\"Preflight OK: {\u0027true\u0027 if cell_pct \u003e= min_flight_pct else \u0027false\u0027}\\n\", end=\"\")\n"
                          },
    "tokens-op/bang-min":  {
                               "title":  "Prefix logical negation with !",
                               "ouro":  "node main\n    (!false) -\u003e Print\nend\n",
                               "output":  "true",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c std::boolalpha \u003c\u003c (!false); }\n",
                               "cs":  "System.Console.Write((!false) ? \"true\" : \"false\");\n",
                               "py":  "print(\"true\" if (not False) else \"false\", end=\"\")\n"
                           },
    "tokens-op/bang-real":  {
                                "title":  "Vault door tamper alert using !",
                                "ouro":  "node main\n    doorClosed := true\n    triggerAlert := !doorClosed\n    [\"Alert: \", triggerAlert, \"\\n\"] -\u003c Print\nend\n",
                                "output":  "Alert: false\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() {\n    bool doorClosed = true;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c \"Alert: \" \u003c\u003c (!doorClosed) \u003c\u003c \"\\n\";\n}\n",
                                "cs":  "bool doorClosed = true;\nSystem.Console.Write($\"Alert: {(!doorClosed ? \"true\" : \"false\")}\\n\");\n",
                                "py":  "door_closed = True\nprint(f\"Alert: {\u0027true\u0027 if (not door_closed) else \u0027false\u0027}\\n\", end=\"\")\n"
                            },
    "tokens-op/amp-min":  {
                              "title":  "Bitwise AND with \u0026",
                              "ouro":  "node main\n    (12 \u0026 10) -\u003e Print\nend\n",
                              "output":  "8",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c (12 \u0026 10); }\n",
                              "cs":  "System.Console.Write(12 \u0026 10);\n",
                              "py":  "print(12 \u0026 10, end=\"\")\n"
                          },
    "tokens-op/amp-real":  {
                               "title":  "Testing permission bitflags with \u0026",
                               "ouro":  "node main\n    modeBits := 6\n    hasWrite := (modeBits \u0026 2) != 0\n    [\"Writable: \", hasWrite, \"\\n\"] -\u003c Print\nend\n",
                               "output":  "Writable: true\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long modeBits = 6;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c \"Writable: \" \u003c\u003c ((modeBits \u0026 2) != 0) \u003c\u003c \"\\n\";\n}\n",
                               "cs":  "long modeBits = 6;\nSystem.Console.Write($\"Writable: {((modeBits \u0026 2) != 0 ? \"true\" : \"false\")}\\n\");\n",
                               "py":  "mode_bits = 6\nprint(f\"Writable: {\u0027true\u0027 if (mode_bits \u0026 2) != 0 else \u0027false\u0027}\\n\", end=\"\")\n"
                           },
    "tokens-op/caret-min":  {
                                "title":  "Bitwise XOR with ^",
                                "ouro":  "node main\n    (6 ^ 3) -\u003e Print\nend\n",
                                "output":  "5",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c (6 ^ 3); }\n",
                                "cs":  "System.Console.Write(6 ^ 3);\n",
                                "py":  "print(6 ^ 3, end=\"\")\n"
                            },
    "tokens-op/caret-real":  {
                                 "title":  "XOR mask cipher round-trip",
                                 "ouro":  "node main\n    plainByte := 73\n    keyByte := 170\n    masked := plainByte ^ keyByte\n    restored := masked ^ keyByte\n    [masked, \" -\u003e \", restored, \"\\n\"] -\u003c Print\nend\n",
                                 "output":  "227 -\u003e 73\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long plainByte = 73, keyByte = 170;\n    long long masked = plainByte ^ keyByte;\n    long long restored = masked ^ keyByte;\n    std::cout \u003c\u003c masked \u003c\u003c \" -\u003e \" \u003c\u003c restored \u003c\u003c \"\\n\";\n}\n",
                                 "cs":  "long plainByte = 73, keyByte = 170;\nlong masked = plainByte ^ keyByte;\nlong restored = masked ^ keyByte;\nSystem.Console.Write($\"{masked} -\u003e {restored}\\n\");\n",
                                 "py":  "plain_byte, key_byte = 73, 170\nmasked = plain_byte ^ key_byte\nrestored = masked ^ key_byte\nprint(f\"{masked} -\u003e {restored}\\n\", end=\"\")\n"
                             },
    "tokens-op/pipe-min":  {
                               "title":  "Bitwise OR with |",
                               "ouro":  "node main\n    (4 | 2) -\u003e Print\nend\n",
                               "output":  "6",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c (4 | 2); }\n",
                               "cs":  "System.Console.Write(4 | 2);\n",
                               "py":  "print(4 | 2, end=\"\")\n"
                           },
    "tokens-op/pipe-real":  {
                                "title":  "Combining capability flags with |",
                                "ouro":  "node main\n    readBit =: 4\n    writeBit =: 2\n    execBit =: 1\n    mask := readBit | writeBit | execBit\n    [\"Mode mask: \", mask, \"\\n\"] -\u003c Print\nend\n",
                                "output":  "Mode mask: 7\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() {\n    const long long readBit = 4, writeBit = 2, execBit = 1;\n    long long mask = readBit | writeBit | execBit;\n    std::cout \u003c\u003c \"Mode mask: \" \u003c\u003c mask \u003c\u003c \"\\n\";\n}\n",
                                "cs":  "const long readBit = 4, writeBit = 2, execBit = 1;\nlong mask = readBit | writeBit | execBit;\nSystem.Console.Write($\"Mode mask: {mask}\\n\");\n",
                                "py":  "READ_BIT, WRITE_BIT, EXEC_BIT = 4, 2, 1\nmask = READ_BIT | WRITE_BIT | EXEC_BIT\nprint(f\"Mode mask: {mask}\\n\", end=\"\")\n"
                            },
    "tokens-op/shl-min":  {
                              "title":  "Left shift with \u003c\u003c",
                              "ouro":  "node main\n    (1 \u003c\u003c 4) -\u003e Print\nend\n",
                              "output":  "16",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c (1LL \u003c\u003c 4); }\n",
                              "cs":  "System.Console.Write(1L \u003c\u003c 4);\n",
                              "py":  "print(1 \u003c\u003c 4, end=\"\")\n"
                          },
    "tokens-op/shl-real":  {
                               "title":  "Packing 24-bit RGB channels with \u003c\u003c",
                               "ouro":  "node main\n    red := 200\n    green := 120\n    blue := 40\n    rgb24 := (red \u003c\u003c 16) | (green \u003c\u003c 8) | blue\n    rgb24 -\u003e Print\nend\n",
                               "output":  "13137960",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long red = 200, green = 120, blue = 40;\n    long long rgb24 = (red \u003c\u003c 16) | (green \u003c\u003c 8) | blue;\n    std::cout \u003c\u003c rgb24;\n}\n",
                               "cs":  "long red = 200, green = 120, blue = 40;\nlong rgb24 = (red \u003c\u003c 16) | (green \u003c\u003c 8) | blue;\nSystem.Console.Write(rgb24);\n",
                               "py":  "red, green, blue = 200, 120, 40\nrgb24 = (red \u003c\u003c 16) | (green \u003c\u003c 8) | blue\nprint(rgb24, end=\"\")\n"
                           },
    "tokens-op/shr-min":  {
                              "title":  "Right shift with \u003e\u003e",
                              "ouro":  "node main\n    (64 \u003e\u003e 2) -\u003e Print\nend\n",
                              "output":  "16",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c (64LL \u003e\u003e 2); }\n",
                              "cs":  "System.Console.Write(64L \u003e\u003e 2);\n",
                              "py":  "print(64 \u003e\u003e 2, end=\"\")\n"
                          },
    "tokens-op/shr-real":  {
                               "title":  "Unpacking RGB green channel and signed \u003e\u003e",
                               "ouro":  "node main\n    packed := 13137960\n    greenCh := (packed \u003e\u003e 8) \u0026 255\n    signedHalf := (-16) \u003e\u003e 2\n    [greenCh, \" \", signedHalf, \"\\n\"] -\u003c Print\nend\n",
                               "output":  "120 -4\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long packed = 13137960;\n    long long greenCh = (packed \u003e\u003e 8) \u0026 255;\n    long long signedHalf = (-16LL) \u003e\u003e 2;\n    std::cout \u003c\u003c greenCh \u003c\u003c \" \" \u003c\u003c signedHalf \u003c\u003c \"\\n\";\n}\n",
                               "cs":  "long packed = 13137960;\nlong greenCh = (packed \u003e\u003e 8) \u0026 255;\nlong signedHalf = (-16L) \u003e\u003e 2;\nSystem.Console.Write($\"{greenCh} {signedHalf}\\n\");\n",
                               "py":  "packed = 13137960\ngreen_ch = (packed \u003e\u003e 8) \u0026 255\nsigned_half = (-16) \u003e\u003e 2\nprint(f\"{green_ch} {signed_half}\\n\", end=\"\")\n"
                           },
    "tokens-op/dotdot-min":  {
                                 "title":  "Half-open range with ..",
                                 "ouro":  "node main\n    0..3 ~\u003e Print\nend\n",
                                 "output":  "012",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nint main() { for (long long i = 0; i \u003c 3; ++i) std::cout \u003c\u003c i; }\n",
                                 "cs":  "for (long i = 0; i \u003c 3; i++) System.Console.Write(i);\n",
                                 "py":  "for i in range(0, 3):\n    print(i, end=\"\")\n"
                             },
    "tokens-op/dotdot-real":  {
                                  "title":  "Printing a page range with ..",
                                  "ouro":  "node PrintPageNum In[pg]\n    [\"p\", pg, \" \"] -\u003c Print\nend\n\nnode main\n    startPage := 10\n    endPage := 14\n    startPage..endPage ~\u003e PrintPageNum\n    \"\\n\" -\u003e Print\nend\n",
                                  "output":  "p10 p11 p12 p13 \n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long startPage = 10, endPage = 14;\n    for (long long pg = startPage; pg \u003c endPage; ++pg) std::cout \u003c\u003c \"p\" \u003c\u003c pg \u003c\u003c \" \";\n    std::cout \u003c\u003c \"\\n\";\n}\n",
                                  "cs":  "long startPage = 10, endPage = 14;\nfor (long pg = startPage; pg \u003c endPage; pg++) System.Console.Write($\"p{pg} \");\nSystem.Console.Write(\"\\n\");\n",
                                  "py":  "start_page, end_page = 10, 14\nfor pg in range(start_page, end_page):\n    print(f\"p{pg} \", end=\"\")\nprint(\"\\n\", end=\"\")\n"
                              },
    "tokens-op/dot-min":  {
                              "title":  "Reading a struct field with .",
                              "ouro":  "struct node Crate\n    Int64 massKg\nend\n\nnode main\n    box := 18 -\u003e Crate\n    box.massKg -\u003e Print\nend\n",
                              "output":  "18",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nstruct Crate { long long massKg; };\nint main() { Crate box{18}; std::cout \u003c\u003c box.massKg; }\n",
                              "cs":  "var box = new Crate { MassKg = 18 }; System.Console.Write(box.MassKg);\nstruct Crate { public long MassKg; }\n",
                              "py":  "from dataclasses import dataclass\n@dataclass\nclass Crate:\n    mass_kg: int\nbox = Crate(18)\nprint(box.mass_kg, end=\"\")\n"
                          },
    "tokens-op/dot-real":  {
                               "title":  "Reading and updating fleet truck fields with .",
                               "ouro":  "struct node FleetTruck\n    Int64 tankLiters\n    Int64 odometerKm\nend\n\nnode main\n    van := [70, 14200] -\u003c FleetTruck\n    van.tankLiters = van.tankLiters - 12\n    van.odometerKm = van.odometerKm + 95\n    [van.tankLiters, \"L @ \", van.odometerKm, \"km\\n\"] -\u003c Print\nend\n",
                               "output":  "58L @ 14295km\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nstruct FleetTruck { long long tankLiters; long long odometerKm; };\nint main() {\n    FleetTruck van{70, 14200};\n    van.tankLiters -= 12;\n    van.odometerKm += 95;\n    std::cout \u003c\u003c van.tankLiters \u003c\u003c \"L @ \" \u003c\u003c van.odometerKm \u003c\u003c \"km\\n\";\n}\n",
                               "cs":  "var van = new FleetTruck(70, 14200);\nvan.TankLiters -= 12;\nvan.OdometerKm += 95;\nSystem.Console.Write($\"{van.TankLiters}L @ {van.OdometerKm}km\\n\");\nstruct FleetTruck(long t, long o) { public long TankLiters = t; public long OdometerKm = o; }\n",
                               "py":  "from dataclasses import dataclass\n@dataclass\nclass FleetTruck:\n    tank_liters: int\n    odometer_km: int\nvan = FleetTruck(70, 14200)\nvan.tank_liters -= 12\nvan.odometer_km += 95\nprint(f\"{van.tank_liters}L @ {van.odometer_km}km\\n\", end=\"\")\n"
                           },
    "tokens-punct/lparen-min":  {
                                    "title":  "Opening a grouped expression with (",
                                    "ouro":  "node main\n    ((3 + 4) * 2) -\u003e Print\nend\n",
                                    "output":  "14",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c ((3 + 4) * 2); }\n",
                                    "cs":  "System.Console.Write((3 + 4) * 2);\n",
                                    "py":  "print((3 + 4) * 2, end=\"\")\n"
                                },
    "tokens-punct/lparen-real":  {
                                     "title":  "Hotel stay pricing grouped with parentheses",
                                     "ouro":  "node main\n    nightlyRate := 110\n    resortFee := 15\n    nights := 4\n    stayTotal := (nightlyRate + resortFee) * nights\n    [\"Stay: $\", stayTotal, \"\\n\"] -\u003c Print\nend\n",
                                     "output":  "Stay: $500\n",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long nightlyRate = 110, resortFee = 15, nights = 4;\n    std::cout \u003c\u003c \"Stay: $\" \u003c\u003c (nightlyRate + resortFee) * nights \u003c\u003c \"\\n\";\n}\n",
                                     "cs":  "long nightlyRate = 110, resortFee = 15, nights = 4;\nSystem.Console.Write($\"Stay: ${(nightlyRate + resortFee) * nights}\\n\");\n",
                                     "py":  "nightly_rate, resort_fee, nights = 110, 15, 4\nprint(f\"Stay: ${(nightly_rate + resort_fee) * nights}\\n\", end=\"\")\n"
                                 },
    "tokens-punct/rparen-min":  {
                                    "title":  "Closing nested parentheses with )",
                                    "ouro":  "node main\n    (10 - (2 + 3)) -\u003e Print\nend\n",
                                    "output":  "5",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c (10 - (2 + 3)); }\n",
                                    "cs":  "System.Console.Write(10 - (2 + 3));\n",
                                    "py":  "print(10 - (2 + 3), end=\"\")\n"
                                },
    "tokens-punct/rparen-real":  {
                                     "title":  "Weather conversion closing grouped math",
                                     "ouro":  "node main\n    degC := 20\n    degF := ((degC * 9) / 5) + 32\n    [degC, \"C = \", degF, \"F\\n\"] -\u003c Print\nend\n",
                                     "output":  "20C = 68F\n",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long degC = 20;\n    long long degF = ((degC * 9) / 5) + 32;\n    std::cout \u003c\u003c degC \u003c\u003c \"C = \" \u003c\u003c degF \u003c\u003c \"F\\n\";\n}\n",
                                     "cs":  "long degC = 20;\nlong degF = ((degC * 9) / 5) + 32;\nSystem.Console.Write($\"{degC}C = {degF}F\\n\");\n",
                                     "py":  "deg_c = 20\ndeg_f = ((deg_c * 9) // 5) + 32\nprint(f\"{deg_c}C = {deg_f}F\\n\", end=\"\")\n"
                                 },
    "tokens-punct/lbracket-min":  {
                                      "title":  "Opening an array literal with [",
                                      "ouro":  "node main\n    nums := [10, 20]\n    nums -\u003e Print\nend\n",
                                      "output":  "Index 0 [10]\nIndex 1 [20]\n",
                                      "exit":  0,
                                      "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003clong long\u003e nums{10, 20};\n    for (size_t i = 0; i \u003c nums.size(); ++i)\n        std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\" \u003c\u003c nums[i] \u003c\u003c \"]\\n\";\n}\n",
                                      "cs":  "long[] nums = [10, 20];\nfor (int i = 0; i \u003c nums.Length; i++) System.Console.Write($\"Index {i} [{nums[i]}]\\n\");\n",
                                      "py":  "nums = [10, 20]\nfor i, v in enumerate(nums):\n    print(f\"Index {i} [{v}]\\n\", end=\"\")\n"
                                  },
    "tokens-punct/lbracket-real":  {
                                       "title":  "Opening port and array lists with [",
                                       "ouro":  "node PrintBonus In[basePay]\n    totalPay := basePay + 150\n    [\"Pay=\", totalPay, \"\\n\"] -\u003c Print\nend\n\nnode main\n    salaries := [1100, 1250]\n    salaries ~\u003e PrintBonus\nend\n",
                                       "output":  "Pay=1250\nPay=1400\n",
                                       "exit":  0,
                                       "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nvoid printBonus(long long basePay) { std::cout \u003c\u003c \"Pay=\" \u003c\u003c (basePay + 150) \u003c\u003c \"\\n\"; }\nint main() {\n    std::vector\u003clong long\u003e salaries{1100, 1250};\n    for (auto s : salaries) printBonus(s);\n}\n",
                                       "cs":  "void PrintBonus(long basePay) =\u003e System.Console.Write($\"Pay={basePay + 150}\\n\");\nlong[] salaries = [1100, 1250];\nforeach (var s in salaries) PrintBonus(s);\n",
                                       "py":  "def print_bonus(base_pay):\n    print(f\"Pay={base_pay + 150}\\n\", end=\"\")\nfor s in [1100, 1250]:\n    print_bonus(s)\n"
                                   },
    "tokens-punct/rbracket-min":  {
                                      "title":  "Closing empty array type with ]",
                                      "ouro":  "node main\n    emptyInts := Int64[]\n    emptyInts -\u003e Print\nend\n",
                                      "output":  "Empty array\n",
                                      "exit":  0,
                                      "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003clong long\u003e emptyInts;\n    if (emptyInts.empty()) std::cout \u003c\u003c \"Empty array\\n\";\n}\n",
                                      "cs":  "long[] emptyInts = [];\nif (emptyInts.Length == 0) System.Console.WriteLine(\"Empty array\");\n",
                                      "py":  "empty_ints = []\nif not empty_ints:\n    print(\"Empty array\")\n"
                                  },
    "tokens-punct/rbracket-real":  {
                                       "title":  "Closing fork-out target list with ]",
                                       "ouro":  "numerator := 29\ndenominator := 4\n\nnode DivMod Out[quot, rem]\n    quot := numerator / denominator\n    rem := numerator % denominator\nend\n\nnode main\n    q := 0\n    r := 0\n    DivMod \u003e- [q, r]\n    [\"q=\", q, \" r=\", r, \"\\n\"] -\u003c Print\nend\n",
                                       "output":  "q=7 r=1\n",
                                       "exit":  0,
                                       "cpp":  "#include \u003ciostream\u003e\n#include \u003cutility\u003e\nstd::pair\u003clong long, long long\u003e divMod() { return {29 / 4, 29 % 4}; }\nint main() {\n    auto [q, r] = divMod();\n    std::cout \u003c\u003c \"q=\" \u003c\u003c q \u003c\u003c \" r=\" \u003c\u003c r \u003c\u003c \"\\n\";\n}\n",
                                       "cs":  "(long, long) DivMod() =\u003e (29 / 4, 29 % 4);\nvar (q, r) = DivMod();\nSystem.Console.Write($\"q={q} r={r}\\n\");\n",
                                       "py":  "q, r = divmod(29, 4)\nprint(f\"q={q} r={r}\\n\", end=\"\")\n"
                                   },
    "tokens-punct/comma-min":  {
                                   "title":  "Separating fork-in items with ,",
                                   "ouro":  "node main\n    [4, 7] -\u003c Print\nend\n",
                                   "output":  "47",
                                   "exit":  0,
                                   "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c 4 \u003c\u003c 7; }\n",
                                   "cs":  "System.Console.Write($\"{4}{7}\");\n",
                                   "py":  "print(f\"{4}{7}\", end=\"\")\n"
                               },
    "tokens-punct/comma-real":  {
                                    "title":  "Multi-port shipping box volume separated by ,",
                                    "ouro":  "node BoxVolume In[lenCm, widCm, hgtCm] Out[volCm3]\n    volCm3 := lenCm * widCm * hgtCm\nend\n\nnode main\n    vol := [12, 8, 5] -\u003c BoxVolume\n    [\"Volume: \", vol, \" cm3\\n\"] -\u003c Print\nend\n",
                                    "output":  "Volume: 480 cm3\n",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\nlong long boxVolume(long long l, long long w, long long h) { return l * w * h; }\nint main() { std::cout \u003c\u003c \"Volume: \" \u003c\u003c boxVolume(12, 8, 5) \u003c\u003c \" cm3\\n\"; }\n",
                                    "cs":  "long BoxVolume(long l, long w, long h) =\u003e l * w * h;\nSystem.Console.Write($\"Volume: {BoxVolume(12, 8, 5)} cm3\\n\");\n",
                                    "py":  "def box_volume(l, w, h):\n    return l * w * h\nprint(f\"Volume: {box_volume(12, 8, 5)} cm3\\n\", end=\"\")\n"
                                },
    "tokens-punct/guardopen-min":  {
                                       "title":  "Opening a guard block with -[",
                                       "ouro":  "node Ping\n    \"pong\" -\u003e Print\nend\n\nnode main\n    ready := true\n    -[ ready -\u003e Ping ]\nend\n",
                                       "output":  "pong",
                                       "exit":  0,
                                       "cpp":  "#include \u003ciostream\u003e\nvoid ping() { std::cout \u003c\u003c \"pong\"; }\nint main() { bool ready = true; if (ready) ping(); }\n",
                                       "cs":  "void Ping() =\u003e System.Console.Write(\"pong\");\nbool ready = true; if (ready) Ping();\n",
                                       "py":  "def ping():\n    print(\"pong\", end=\"\")\nready = True\nif ready:\n    ping()\n"
                                   },
    "tokens-punct/guardopen-real":  {
                                        "title":  "Loyalty tier guard opened with -[",
                                        "ouro":  "node main\n    points := 320\n    tier := \"Bronze\"\n    tier -[ points \u003e= 500 \u003c- \"Gold\" | points \u003e= 100 \u003c- \"Silver\" ]\n    [\"Tier: \", tier, \"\\n\"] -\u003c Print\nend\n",
                                        "output":  "Tier: Silver\n",
                                        "exit":  0,
                                        "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    long long points = 320;\n    std::string tier = points \u003e= 500 ? \"Gold\" : (points \u003e= 100 ? \"Silver\" : \"Bronze\");\n    std::cout \u003c\u003c \"Tier: \" \u003c\u003c tier \u003c\u003c \"\\n\";\n}\n",
                                        "cs":  "long points = 320;\nstring tier = points \u003e= 500 ? \"Gold\" : (points \u003e= 100 ? \"Silver\" : \"Bronze\");\nSystem.Console.Write($\"Tier: {tier}\\n\");\n",
                                        "py":  "points = 320\ntier = \"Gold\" if points \u003e= 500 else (\"Silver\" if points \u003e= 100 else \"Bronze\")\nprint(f\"Tier: {tier}\\n\", end=\"\")\n"
                                    },
    "tokens-punct/guardclose-min":  {
                                        "title":  "Closing a guard block with ]-",
                                        "ouro":  "node Launch\n    \"liftoff\" -\u003e Print\nend\n\nnode main\n    armed := true\n    -[ armed -\u003e Launch ]-\nend\n",
                                        "output":  "liftoff",
                                        "exit":  0,
                                        "cpp":  "#include \u003ciostream\u003e\nvoid launch() { std::cout \u003c\u003c \"liftoff\"; }\nint main() { bool armed = true; if (armed) launch(); }\n",
                                        "cs":  "void Launch() =\u003e System.Console.Write(\"liftoff\");\nbool armed = true; if (armed) Launch();\n",
                                        "py":  "def launch():\n    print(\"liftoff\", end=\"\")\narmed = True\nif armed:\n    launch()\n"
                                    },
    "tokens-punct/guardclose-real":  {
                                         "title":  "Incubator thermal guard closed with ]-",
                                         "ouro":  "node CoolDown\n    \"Cooling\\n\" -\u003e Print\nend\n\nnode WarmUp\n    \"Heating\\n\" -\u003e Print\nend\n\nnode Idle\n    \"Nominal\\n\" -\u003e Print\nend\n\nnode main\n    chamberC := 8\n    -[ chamberC \u003e 40 -\u003e CoolDown | chamberC \u003c 15 -\u003e WarmUp | Idle ]-\nend\n",
                                         "output":  "Heating\n",
                                         "exit":  0,
                                         "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long chamberC = 8;\n    if (chamberC \u003e 40) std::cout \u003c\u003c \"Cooling\\n\";\n    else if (chamberC \u003c 15) std::cout \u003c\u003c \"Heating\\n\";\n    else std::cout \u003c\u003c \"Nominal\\n\";\n}\n",
                                         "cs":  "long chamberC = 8;\nif (chamberC \u003e 40) System.Console.Write(\"Cooling\\n\");\nelse if (chamberC \u003c 15) System.Console.Write(\"Heating\\n\");\nelse System.Console.Write(\"Nominal\\n\");\n",
                                         "py":  "chamber_c = 8\nif chamber_c \u003e 40:\n    print(\"Cooling\\n\", end=\"\")\nelif chamber_c \u003c 15:\n    print(\"Heating\\n\", end=\"\")\nelse:\n    print(\"Nominal\\n\", end=\"\")\n"
                                     },
    "tokens-punct/guardpipe-min":  {
                                       "title":  "Separating guard arms with |",
                                       "ouro":  "node Fail\n    \"fail\" -\u003e Print\nend\n\nnode Pass\n    \"pass\" -\u003e Print\nend\n\nnode main\n    -[ false -\u003e Fail | Pass ]-\nend\n",
                                       "output":  "pass",
                                       "exit":  0,
                                       "cpp":  "#include \u003ciostream\u003e\nint main() { if (false) std::cout \u003c\u003c \"fail\"; else std::cout \u003c\u003c \"pass\"; }\n",
                                       "cs":  "if (false) System.Console.Write(\"fail\"); else System.Console.Write(\"pass\");\n",
                                       "py":  "print(\"fail\" if False else \"pass\", end=\"\")\n"
                                   },
    "tokens-punct/guardpipe-real":  {
                                        "title":  "Postal weight brackets separated by |",
                                        "ouro":  "node main\n    parcelKg := 4\n    postageCents := 0\n    postageCents -[ parcelKg \u003c= 1 \u003c- 300 | parcelKg \u003c= 5 \u003c- 700 | true \u003c- 1200 ]\n    [\"Postage: \", postageCents, \" cents\\n\"] -\u003c Print\nend\n",
                                        "output":  "Postage: 700 cents\n",
                                        "exit":  0,
                                        "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long parcelKg = 4;\n    long long postageCents = parcelKg \u003c= 1 ? 300 : (parcelKg \u003c= 5 ? 700 : 1200);\n    std::cout \u003c\u003c \"Postage: \" \u003c\u003c postageCents \u003c\u003c \" cents\\n\";\n}\n",
                                        "cs":  "long parcelKg = 4;\nlong postageCents = parcelKg \u003c= 1 ? 300 : (parcelKg \u003c= 5 ? 700 : 1200);\nSystem.Console.Write($\"Postage: {postageCents} cents\\n\");\n",
                                        "py":  "parcel_kg = 4\npostage_cents = 300 if parcel_kg \u003c= 1 else (700 if parcel_kg \u003c= 5 else 1200)\nprint(f\"Postage: {postage_cents} cents\\n\", end=\"\")\n"
                                    },
    "tokens-punct/whileopen-min":  {
                                       "title":  "Opening a while loop condition with ~[",
                                       "ouro":  "node main\n    n := 0\n    ~[ n \u003c 2 ]~\u003e n++\n    n -\u003e Print\nend\n",
                                       "output":  "2",
                                       "exit":  0,
                                       "cpp":  "#include \u003ciostream\u003e\nint main() { long long n = 0; while (n \u003c 2) n++; std::cout \u003c\u003c n; }\n",
                                       "cs":  "long n = 0; while (n \u003c 2) n++; System.Console.Write(n);\n",
                                       "py":  "n = 0\nwhile n \u003c 2:\n    n += 1\nprint(n, end=\"\")\n"
                                   },
    "tokens-punct/whileopen-real":  {
                                        "title":  "Exponential cell doubling loop opened with ~[",
                                        "ouro":  "cells := 1\n\nnode DoubleCells\n    cells = cells * 2\nend\n\nnode main\n    ~[ cells \u003c 64 ]~\u003e DoubleCells\n    [\"Cells: \", cells, \"\\n\"] -\u003c Print\nend\n",
                                        "output":  "Cells: 64\n",
                                        "exit":  0,
                                        "cpp":  "#include \u003ciostream\u003e\nlong long cells = 1;\nint main() { while (cells \u003c 64) cells *= 2; std::cout \u003c\u003c \"Cells: \" \u003c\u003c cells \u003c\u003c \"\\n\"; }\n",
                                        "cs":  "long cells = 1;\nwhile (cells \u003c 64) cells *= 2;\nSystem.Console.Write($\"Cells: {cells}\\n\");\n",
                                        "py":  "cells = 1\nwhile cells \u003c 64:\n    cells *= 2\nprint(f\"Cells: {cells}\\n\", end=\"\")\n"
                                    },
    "tokens-punct/whileclose-min":  {
                                        "title":  "Closing while header with ]~\u003e",
                                        "ouro":  "node main\n    ticks := 3\n    ~[ ticks \u003e 0 ]~\u003e ticks--\n    ticks -\u003e Print\nend\n",
                                        "output":  "0",
                                        "exit":  0,
                                        "cpp":  "#include \u003ciostream\u003e\nint main() { long long ticks = 3; while (ticks \u003e 0) ticks--; std::cout \u003c\u003c ticks; }\n",
                                        "cs":  "long ticks = 3; while (ticks \u003e 0) ticks--; System.Console.Write(ticks);\n",
                                        "py":  "ticks = 3\nwhile ticks \u003e 0:\n    ticks -= 1\nprint(ticks, end=\"\")\n"
                                    },
    "tokens-punct/whileclose-real":  {
                                         "title":  "Metronome ticks triggered by ]~\u003e",
                                         "ouro":  "beat := 0\n\nnode EmitBeat\n    beat -\u003e Print\n    beat++\nend\n\nnode main\n    ~[ beat \u003c 5 ]~\u003e EmitBeat\n    \"\\n\" -\u003e Print\nend\n",
                                         "output":  "01234\n",
                                         "exit":  0,
                                         "cpp":  "#include \u003ciostream\u003e\nint main() {\n    for (long long beat = 0; beat \u003c 5; ++beat) std::cout \u003c\u003c beat;\n    std::cout \u003c\u003c \"\\n\";\n}\n",
                                         "cs":  "for (long beat = 0; beat \u003c 5; beat++) System.Console.Write(beat);\nSystem.Console.Write(\"\\n\");\n",
                                         "py":  "for beat in range(5):\n    print(beat, end=\"\")\nprint(\"\\n\", end=\"\")\n"
                                     },
    "tokens-punct/comment-min":  {
                                     "title":  "Single-line comment with //",
                                     "ouro":  "node main\n    // Skip this note at compile time\n    99 -\u003e Print\nend\n",
                                     "output":  "99",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\nint main() { // Skip this note at compile time\n    std::cout \u003c\u003c 99; }\n",
                                     "cs":  "// Skip this note at compile time\nSystem.Console.Write(99);\n",
                                     "py":  "# Skip this note at compile time\nprint(99, end=\"\")\n"
                                 },
    "tokens-punct/comment-real":  {
                                      "title":  "Inline comments and // inside strings",
                                      "ouro":  "node main\n    // Configure endpoint without stripping string slashes\n    endpoint := \"https://api.example.test\"  // base URL\n    [endpoint, \"\\n\"] -\u003c Print\nend\n",
                                      "output":  "https://api.example.test\n",
                                      "exit":  0,
                                      "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    // Configure endpoint without stripping string slashes\n    std::string endpoint = \"https://api.example.test\"; // base URL\n    std::cout \u003c\u003c endpoint \u003c\u003c \"\\n\";\n}\n",
                                      "cs":  "// Configure endpoint without stripping string slashes\nstring endpoint = \"https://api.example.test\"; // base URL\nSystem.Console.Write($\"{endpoint}\\n\");\n",
                                      "py":  "# Configure endpoint without stripping string slashes\nendpoint = \"https://api.example.test\"  # base URL\nprint(f\"{endpoint}\\n\", end=\"\")\n"
                                  },
    "tokens-lit/int-min":  {
                               "title":  "Decimal integer literal",
                               "ouro":  "node main\n    42 -\u003e Print\nend\n",
                               "output":  "42",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c 42; }\n",
                               "cs":  "System.Console.Write(42);\n",
                               "py":  "print(42, end=\"\")\n"
                           },
    "tokens-lit/int-real":  {
                                "title":  "Signed and unsigned 64-bit integer literal bounds",
                                "ouro":  "node main\n    Int8 lowByte := -128\n    UInt64 maxU := 18446744073709551615\n    [lowByte, \" .. \", maxU, \"\\n\"] -\u003c Print\nend\n",
                                "output":  "-128 .. 18446744073709551615\n",
                                "exit":  0,
                                "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    int8_t lowByte = -128;\n    uint64_t maxU = 18446744073709551615ULL;\n    std::cout \u003c\u003c static_cast\u003cint\u003e(lowByte) \u003c\u003c \" .. \" \u003c\u003c maxU \u003c\u003c \"\\n\";\n}\n",
                                "cs":  "sbyte lowByte = -128;\nulong maxU = 18446744073709551615UL;\nSystem.Console.Write($\"{lowByte} .. {maxU}\\n\");\n",
                                "py":  "low_byte = -128\nmax_u = 18446744073709551615\nprint(f\"{low_byte} .. {max_u}\\n\", end=\"\")\n"
                            },
    "tokens-lit/float-min":  {
                                 "title":  "Decimal floating-point literal",
                                 "ouro":  "node main\n    3.5 -\u003e Print\nend\n",
                                 "output":  "3.5",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c 3.5; }\n",
                                 "cs":  "System.Console.Write(3.5);\n",
                                 "py":  "print(3.5, end=\"\")\n"
                             },
    "tokens-lit/float-real":  {
                                  "title":  "Float32 vs Float64 literal precision",
                                  "ouro":  "node main\n    Float32 approxPi := 3.1415927\n    Float64 exactPi := 3.141592653589793\n    [approxPi, \" vs \", exactPi, \"\\n\"] -\u003c Print\nend\n",
                                  "output":  "3.1415927 vs 3.141592653589793\n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciomanip\u003e\n#include \u003ciostream\u003e\nint main() {\n    float approxPi = 3.1415927f;\n    double exactPi = 3.141592653589793;\n    std::cout \u003c\u003c std::setprecision(8) \u003c\u003c approxPi \u003c\u003c \" vs \" \u003c\u003c std::setprecision(16) \u003c\u003c exactPi \u003c\u003c \"\\n\";\n}\n",
                                  "cs":  "float approxPi = 3.1415927f;\ndouble exactPi = 3.141592653589793;\nSystem.Console.Write($\"{approxPi} vs {exactPi}\\n\");\n",
                                  "py":  "approx_pi = 3.1415927\nexact_pi = 3.141592653589793\nprint(f\"{approx_pi} vs {exact_pi}\\n\", end=\"\")\n"
                              },
    "tokens-lit/string-min":  {
                                  "title":  "Double-quoted string literal",
                                  "ouro":  "node main\n    \"Hello\\n\" -\u003e Print\nend\n",
                                  "output":  "Hello\n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c \"Hello\\n\"; }\n",
                                  "cs":  "System.Console.Write(\"Hello\\n\");\n",
                                  "py":  "print(\"Hello\\n\", end=\"\")\n"
                              },
    "tokens-lit/string-real":  {
                                   "title":  "String literal with tab, quote, and backslash escapes",
                                   "ouro":  "node main\n    row := \"Key\\tValue\\n\\\"Mode\\\"\\tC:\\\\bin\\n\"\n    row -\u003e Print\nend\n",
                                   "output":  "Key\tValue\n\"Mode\"\tC:\\bin\n",
                                   "exit":  0,
                                   "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    std::string row = \"Key\\tValue\\n\\\"Mode\\\"\\tC:\\\\bin\\n\";\n    std::cout \u003c\u003c row;\n}\n",
                                   "cs":  "string row = \"Key\\tValue\\n\\\"Mode\\\"\\tC:\\\\bin\\n\";\nSystem.Console.Write(row);\n",
                                   "py":  "row = \"Key\\tValue\\n\\\"Mode\\\"\\tC:\\\\bin\\n\"\nprint(row, end=\"\")\n"
                               },
    "tokens-lit/char-min":  {
                                "title":  "Single-quoted char literal",
                                "ouro":  "node main\n    \u0027Z\u0027 -\u003e Print\nend\n",
                                "output":  "Z",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c \u0027Z\u0027; }\n",
                                "cs":  "System.Console.Write(\u0027Z\u0027);\n",
                                "py":  "print(\u0027Z\u0027, end=\"\")\n"
                            },
    "tokens-lit/char-real":  {
                                 "title":  "Escaped char delimiters",
                                 "ouro":  "node main\n    quoteCh := \u0027\\\u0027\u0027\n    sepCh := \u0027/\u0027\n    endCh := \u0027\\n\u0027\n    [quoteCh, sepCh, quoteCh, endCh] -\u003c Print\nend\n",
                                 "output":  "\u0027/\u0027\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c \u0027\\\u0027\u0027 \u003c\u003c \u0027/\u0027 \u003c\u003c \u0027\\\u0027\u0027 \u003c\u003c \u0027\\n\u0027; }\n",
                                 "cs":  "System.Console.Write($\"{\u0027\\\u0027\u0027}{\u0027/\u0027}{\u0027\\\u0027\u0027}{\u0027\\n\u0027}\");\n",
                                 "py":  "print(f\"{\u0027\\\u0027\u0027}{\u0027/\u0027}{\u0027\\\u0027\u0027}{\u0027\\n\u0027}\", end=\"\")\n"
                             },
    "tokens-lit/bool-min":  {
                                "title":  "Boolean literal",
                                "ouro":  "node main\n    true -\u003e Print\nend\n",
                                "output":  "true",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c std::boolalpha \u003c\u003c true; }\n",
                                "cs":  "System.Console.Write(\"true\");\n",
                                "py":  "print(\"true\", end=\"\")\n"
                            },
    "tokens-lit/bool-real":  {
                                 "title":  "Paint curing check with true and false",
                                 "ouro":  "node main\n    isDry := true\n    isHumid := false\n    readyCoat := isDry and (not isHumid)\n    [\"Ready for coat: \", readyCoat, \"\\n\"] -\u003c Print\nend\n",
                                 "output":  "Ready for coat: true\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nint main() {\n    bool isDry = true, isHumid = false;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c \"Ready for coat: \" \u003c\u003c (isDry \u0026\u0026 !isHumid) \u003c\u003c \"\\n\";\n}\n",
                                 "cs":  "bool isDry = true, isHumid = false;\nSystem.Console.Write($\"Ready for coat: {(isDry \u0026\u0026 !isHumid ? \"true\" : \"false\")}\\n\");\n",
                                 "py":  "is_dry, is_humid = True, False\nprint(f\"Ready for coat: {\u0027true\u0027 if (is_dry and not is_humid) else \u0027false\u0027}\\n\", end=\"\")\n"
                             },
    "tokens-lit/array-min":  {
                                 "title":  "Bracketed array literal",
                                 "ouro":  "node main\n    levels := [10, 20, 30]\n    levels -\u003e Print\nend\n",
                                 "output":  "Index 0 [10]\nIndex 1 [20]\nIndex 2 [30]\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003clong long\u003e levels{10, 20, 30};\n    for (size_t i = 0; i \u003c levels.size(); ++i)\n        std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\" \u003c\u003c levels[i] \u003c\u003c \"]\\n\";\n}\n",
                                 "cs":  "long[] levels = [10, 20, 30];\nfor (int i = 0; i \u003c levels.Length; i++) System.Console.Write($\"Index {i} [{levels[i]}]\\n\");\n",
                                 "py":  "for i, v in enumerate([10, 20, 30]):\n    print(f\"Index {i} [{v}]\\n\", end=\"\")\n"
                             },
    "tokens-lit/array-real":  {
                                  "title":  "Iterating over a weekday shift array literal",
                                  "ouro":  "node EchoDay In[dayName]\n    [\"Shift: \", dayName, \"\\n\"] -\u003c Print\nend\n\nnode main\n    weekdays := [\"Mon\", \"Tue\", \"Wed\"]\n    weekdays ~\u003e EchoDay\nend\n",
                                  "output":  "Shift: Mon\nShift: Tue\nShift: Wed\n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003cstd::string\u003e weekdays{\"Mon\", \"Tue\", \"Wed\"};\n    for (const auto\u0026 d : weekdays) std::cout \u003c\u003c \"Shift: \" \u003c\u003c d \u003c\u003c \"\\n\";\n}\n",
                                  "cs":  "string[] weekdays = [\"Mon\", \"Tue\", \"Wed\"];\nforeach (var d in weekdays) System.Console.Write($\"Shift: {d}\\n\");\n",
                                  "py":  "for d in [\"Mon\", \"Tue\", \"Wed\"]:\n    print(f\"Shift: {d}\\n\", end=\"\")\n"
                              },
    "tokens-lit/emptycoll-min":  {
                                     "title":  "Empty typed array literal T[]",
                                     "ouro":  "node main\n    emptyFloats := Float64[]\n    emptyFloats -\u003e Print\nend\n",
                                     "output":  "Empty array\n",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003cdouble\u003e emptyFloats;\n    if (emptyFloats.empty()) std::cout \u003c\u003c \"Empty array\\n\";\n}\n",
                                     "cs":  "double[] emptyFloats = [];\nif (emptyFloats.Length == 0) System.Console.WriteLine(\"Empty array\");\n",
                                     "py":  "empty_floats = []\nif not empty_floats:\n    print(\"Empty array\")\n"
                                 },
    "tokens-lit/emptycoll-real":  {
                                      "title":  "Empty typed list populated with deposits",
                                      "ouro":  "dep := 0\n\nnode NextDeposit Out[amt]\n    dep = dep + 250\n    amt := dep\nend\n\nnode main\n    ledger := Int64 List[]\n    ledger \u003c~ NextDeposit\n    ledger \u003c~ NextDeposit\n    ledger -\u003e Print\nend\n",
                                      "output":  "Index 0 [250]\nIndex 1 [500]\n",
                                      "exit":  0,
                                      "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nlong long dep = 0;\nlong long nextDeposit() { dep += 250; return dep; }\nint main() {\n    std::vector\u003clong long\u003e ledger{nextDeposit(), nextDeposit()};\n    for (size_t i = 0; i \u003c ledger.size(); ++i)\n        std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\" \u003c\u003c ledger[i] \u003c\u003c \"]\\n\";\n}\n",
                                      "cs":  "using System.Collections.Generic;\nlong dep = 0;\nlong NextDeposit() { dep += 250; return dep; }\nvar ledger = new List\u003clong\u003e { NextDeposit(), NextDeposit() };\nfor (int i = 0; i \u003c ledger.Count; i++)\n    System.Console.Write($\"Index {i} [{ledger[i]}]\\n\");\n",
                                      "py":  "dep = 0\ndef next_deposit():\n    global dep\n    dep += 250\n    return dep\nledger = [next_deposit(), next_deposit()]\nfor i, v in enumerate(ledger):\n    print(f\"Index {i} [{v}]\\n\", end=\"\")\n"
                                  },
    "guide/nodes-minimal":  {
                                "title":  "Minimal main entry node",
                                "ouro":  "node main\n    \"Beacon online\\n\" -\u003e Print\nend\n",
                                "output":  "Beacon online\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c \"Beacon online\\n\"; }\n",
                                "cs":  "System.Console.Write(\"Beacon online\\n\");\n",
                                "py":  "print(\"Beacon online\\n\", end=\"\")\n"
                            },
    "guide/nodes-ports":  {
                              "title":  "Node with In and Out ports",
                              "ouro":  "node FrameRate In[frames, seconds] Out[fps]\n    fps := frames / seconds\nend\n\nnode main\n    rate := [240, 4] -\u003c FrameRate\n    [\"FPS: \", rate, \"\\n\"] -\u003c Print\nend\n",
                              "output":  "FPS: 60\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nlong long frameRate(long long frames, long long seconds) { return frames / seconds; }\nint main() { std::cout \u003c\u003c \"FPS: \" \u003c\u003c frameRate(240, 4) \u003c\u003c \"\\n\"; }\n",
                              "cs":  "long FrameRate(long frames, long seconds) =\u003e frames / seconds;\nSystem.Console.Write($\"FPS: {FrameRate(240, 4)}\\n\");\n",
                              "py":  "def frame_rate(frames, seconds): return frames // seconds\nprint(f\"FPS: {frame_rate(240, 4)}\\n\", end=\"\")\n"
                          },
    "guide/nodes-multifile":  {
                                  "title":  "Sibling .nod file module",
                                  "ouro":  "Import \"gearbox.nod\"\nnode main\n    ratio := [45, 15] -\u003c GearRatio\n    [\"Ratio: \", ratio, \":1\\n\"] -\u003c Print\nend\n",
                                  "nod":  {
                                              "gearbox.nod":  "node GearRatio In[teethIn, teethOut] Out[ratio]\n    ratio := teethIn / teethOut\nend\n"
                                          },
                                  "output":  "Ratio: 3:1\n",
                                  "exit":  0,
                                  "cpp":  "// gearbox.hpp\nlong long gearRatio(long long teethIn, long long teethOut) { return teethIn / teethOut; }\n// main.cpp\n#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c \"Ratio: \" \u003c\u003c gearRatio(45, 15) \u003c\u003c \":1\\n\"; }\n",
                                  "cs":  "// Gearbox.cs\nstatic class Gearbox { public static long GearRatio(long a, long b) =\u003e a / b; }\n// Program.cs\nSystem.Console.Write($\"Ratio: {Gearbox.GearRatio(45, 15)}:1\\n\");\n",
                                  "py":  "# gearbox.py\ndef gear_ratio(a, b): return a // b\n# main.py\nprint(f\"Ratio: {gear_ratio(45, 15)}:1\\n\", end=\"\")\n"
                              },
    "guide/nodes-unset-out":  {
                                  "title":  "Unset Out port emits CH2101 warning and is skipped",
                                  "ouro":  "node VaultStatus Out[alarmNote, openUnits]\n    openUnits := 14\nend\n\nnode main\n    VaultStatus -\u003e Print\n    \"\\n\" -\u003e Print\nend\n",
                                  "output":  "14\n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\n#include \u003coptional\u003e\n#include \u003cstring\u003e\nvoid vaultStatus(std::optional\u003cstd::string\u003e\u0026 alarmNote, long long\u0026 openUnits) { openUnits = 14; }\nint main() { std::optional\u003cstd::string\u003e a; long long u = 0; vaultStatus(a, u); std::cout \u003c\u003c u \u003c\u003c \"\\n\"; }\n",
                                  "cs":  "void VaultStatus(out string? alarmNote, out long openUnits) { alarmNote = null; openUnits = 14; }\nVaultStatus(out _, out long u);\nSystem.Console.Write($\"{u}\\n\");\n",
                                  "py":  "def vault_status(): return None, 14\n_, u = vault_status()\nprint(f\"{u}\\n\", end=\"\")\n"
                              },
    "guide/bindings-mut-immut":  {
                                     "title":  "Mutable :=, immutable =:, and reassignment =",
                                     "ouro":  "node main\n    meterCents := 25\n    stepCents =: 15\n    meterCents = meterCents + stepCents\n    [\"Meter: \", meterCents, \"c\\n\"] -\u003c Print\nend\n",
                                     "output":  "Meter: 40c\n",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long meterCents = 25;\n    const long long stepCents = 15;\n    meterCents = meterCents + stepCents;\n    std::cout \u003c\u003c \"Meter: \" \u003c\u003c meterCents \u003c\u003c \"c\\n\";\n}\n",
                                     "cs":  "long meterCents = 25;\nconst long stepCents = 15;\nmeterCents = meterCents + stepCents;\nSystem.Console.Write($\"Meter: {meterCents}c\\n\");\n",
                                     "py":  "meter_cents = 25\nSTEP_CENTS = 15\nmeter_cents = meter_cents + STEP_CENTS\nprint(f\"Meter: {meter_cents}c\\n\", end=\"\")\n"
                                 },
    "guide/bindings-toplevel":  {
                                    "title":  "Top-level shared bindings across nodes",
                                    "ouro":  "fuelCap =: 120\nfuelLeft := 95\n\nnode BurnFuel In[used]\n    fuelLeft = fuelLeft - used\nend\n\nnode main\n    30 -\u003e BurnFuel\n    [\"Left: \", fuelLeft, \"/\", fuelCap, \"\\n\"] -\u003c Print\nend\n",
                                    "output":  "Left: 65/120\n",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\nconst long long fuelCap = 120;\nlong long fuelLeft = 95;\nvoid burnFuel(long long used) { fuelLeft -= used; }\nint main() { burnFuel(30); std::cout \u003c\u003c \"Left: \" \u003c\u003c fuelLeft \u003c\u003c \"/\" \u003c\u003c fuelCap \u003c\u003c \"\\n\"; }\n",
                                    "cs":  "const long fuelCap = 120;\nlong fuelLeft = 95;\nvoid BurnFuel(long used) { fuelLeft -= used; }\nBurnFuel(30);\nSystem.Console.Write($\"Left: {fuelLeft}/{fuelCap}\\n\");\n",
                                    "py":  "FUEL_CAP = 120\nfuel_left = 95\ndef burn_fuel(used):\n    global fuel_left\n    fuel_left -= used\nburn_fuel(30)\nprint(f\"Left: {fuel_left}/{FUEL_CAP}\\n\", end=\"\")\n"
                                },
    "guide/bindings-typed-wrap":  {
                                      "title":  "Explicit width binding with wrap on overflow",
                                      "ouro":  "node main\n    UInt8 dialPos := 250\n    dialPos = dialPos + 12\n    [\"Dial: \", dialPos, \"\\n\"] -\u003c Print\nend\n",
                                      "output":  "Dial: 6\n",
                                      "exit":  0,
                                      "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() { uint8_t dialPos = 250; dialPos = uint8_t(dialPos + 12); std::cout \u003c\u003c \"Dial: \" \u003c\u003c +dialPos \u003c\u003c \"\\n\"; }\n",
                                      "cs":  "byte dialPos = 250;\ndialPos = unchecked((byte)(dialPos + 12));\nSystem.Console.Write($\"Dial: {dialPos}\\n\");\n",
                                      "py":  "dial_pos = 250\ndial_pos = (dial_pos + 12) \u0026 0xFF\nprint(f\"Dial: {dial_pos}\\n\", end=\"\")\n"
                                  },
    "guide/bindings-rebind-immut":  {
                                        "title":  "Compile error reassigning an immutable =: binding",
                                        "ouro":  "node main\n    serialCode =: \"A9\"\n    serialCode = \"B1\"\nend\n",
                                        "errorCode":  "CH2212",
                                        "errorLine":  3,
                                        "output":  "main.ouro:3:5: error CH2212: cannot assign to immutable \u0027serialCode\u0027 (string)\n   |\n 3 |     serialCode = \"B1\"\n   |     ^^^^^^^^^^ immutable\n   |\n reason: \u0027serialCode\u0027 was declared with \u0027=:\u0027, which makes it immutable, so it can never be assigned\n         again.\n   help: declare it with \u0027:=\u0027 to make it mutable: serialCode := ...\n\n1 error\n",
                                        "cpp":  "// C++: error: assignment of read-only variable \u0027serialCode\u0027\nconst std::string serialCode = \"A9\";\n",
                                        "cs":  "// C#: error CS0131: The left-hand side of an assignment must be a variable\nconst string serialCode = \"A9\";\n",
                                        "py":  "# Python: Final warns in static type checkers\nfrom typing import Final\nserial_code: Final[str] = \"A9\"\n"
                                    },
    "guide/types-integers":  {
                                 "title":  "Signed and unsigned integer width roster",
                                 "ouro":  "node main\n    Int8 delta := -12\n    Int16 altitude := 4200\n    Int32 sector := -90000\n    Int64 epoch := 1700000000\n    UInt8 rev := 7\n    UInt16 portNum := 8080\n    UInt32 crcMask := 65535\n    UInt64 pulseCount := 900000\n    [delta, \" \", altitude, \" \", sector, \" \", epoch, \"\\n\"] -\u003c Print\n    [rev, \" \", portNum, \" \", crcMask, \" \", pulseCount, \"\\n\"] -\u003c Print\nend\n",
                                 "output":  "-12 4200 -90000 1700000000\n7 8080 65535 900000\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    int8_t delta = -12; int16_t altitude = 4200; int32_t sector = -90000; int64_t epoch = 1700000000;\n    uint8_t rev = 7; uint16_t portNum = 8080; uint32_t crcMask = 65535; uint64_t pulseCount = 900000;\n    std::cout \u003c\u003c +delta \u003c\u003c \" \" \u003c\u003c altitude \u003c\u003c \" \" \u003c\u003c sector \u003c\u003c \" \" \u003c\u003c epoch \u003c\u003c \"\\n\";\n    std::cout \u003c\u003c +rev \u003c\u003c \" \" \u003c\u003c portNum \u003c\u003c \" \" \u003c\u003c crcMask \u003c\u003c \" \" \u003c\u003c pulseCount \u003c\u003c \"\\n\";\n}\n",
                                 "cs":  "sbyte delta = -12; short altitude = 4200; int sector = -90000; long epoch = 1700000000;\nbyte rev = 7; ushort portNum = 8080; uint crcMask = 65535; ulong pulseCount = 900000;\nSystem.Console.Write($\"{delta} {altitude} {sector} {epoch}\\n{rev} {portNum} {crcMask} {pulseCount}\\n\");\n",
                                 "py":  "delta, altitude, sector, epoch = -12, 4200, -90000, 1700000000\nrev, port_num, crc_mask, pulse_count = 7, 8080, 65535, 900000\nprint(f\"{delta} {altitude} {sector} {epoch}\\n{rev} {port_num} {crc_mask} {pulse_count}\\n\", end=\"\")\n"
                             },
    "guide/types-floats-text":  {
                                    "title":  "Float32, Float64, bool, char, and string",
                                    "ouro":  "node main\n    Float32 humidity := 62.5\n    Float64 pressureKpa := 101.325\n    bool sensorReady := true\n    char zoneCode := \u0027W\u0027\n    string station := \"Ridge-4\"\n    [station, \" [\", zoneCode, \"] ready=\", sensorReady, \" hum=\", humidity, \" kPa=\", pressureKpa, \"\\n\"] -\u003c Print\nend\n",
                                    "output":  "Ridge-4 [W] ready=true hum=62.5 kPa=101.325\n",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    float humidity = 62.5f; double pressureKpa = 101.325;\n    bool sensorReady = true; char zoneCode = \u0027W\u0027; std::string station = \"Ridge-4\";\n    std::cout \u003c\u003c station \u003c\u003c \" [\" \u003c\u003c zoneCode \u003c\u003c \"] ready=\" \u003c\u003c (sensorReady ? \"true\" : \"false\") \u003c\u003c \" hum=\" \u003c\u003c humidity \u003c\u003c \" kPa=\" \u003c\u003c pressureKpa \u003c\u003c \"\\n\";\n}\n",
                                    "cs":  "float humidity = 62.5f; double pressureKpa = 101.325;\nbool sensorReady = true; char zoneCode = \u0027W\u0027; string station = \"Ridge-4\";\nSystem.Console.Write($\"{station} [{zoneCode}] ready={(sensorReady ? \"true\" : \"false\")} hum={humidity} kPa={pressureKpa}\\n\");\n",
                                    "py":  "humidity, pressure_kpa = 62.5, 101.325\nsensor_ready, zone_code, station = True, \u0027W\u0027, \"Ridge-4\"\nprint(f\"{station} [{zone_code}] ready={\u0027true\u0027 if sensor_ready else \u0027false\u0027} hum={humidity} kPa={pressure_kpa}\\n\", end=\"\")\n"
                                },
    "guide/types-promotion":  {
                                  "title":  "Numeric type promotion across widths and float",
                                  "ouro":  "node main\n    Int16 baseUnits := 40\n    Int32 extraUnits := 1200\n    Float64 scaleFactor := 1.25\n    combined := (baseUnits + extraUnits) * scaleFactor\n    [\"Scaled: \", combined, \"\\n\"] -\u003c Print\nend\n",
                                  "output":  "Scaled: 1550\n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    int16_t baseUnits = 40; int32_t extraUnits = 1200; double scaleFactor = 1.25;\n    double combined = (baseUnits + extraUnits) * scaleFactor;\n    std::cout \u003c\u003c \"Scaled: \" \u003c\u003c combined \u003c\u003c \"\\n\";\n}\n",
                                  "cs":  "short baseUnits = 40; int extraUnits = 1200; double scaleFactor = 1.25;\ndouble combined = (baseUnits + extraUnits) * scaleFactor;\nSystem.Console.Write($\"Scaled: {combined}\\n\");\n",
                                  "py":  "base_units, extra_units, scale_factor = 40, 1200, 1.25\ncombined = (base_units + extra_units) * scale_factor\nprint(f\"Scaled: {combined:g}\\n\", end=\"\")\n"
                              },
    "guide/types-sticky-mismatch":  {
                                        "title":  "Compile error breaking sticky type on reassignment",
                                        "ouro":  "node main\n    doorArmed := false\n    doorArmed = \"yes\"\nend\n",
                                        "errorCode":  "CH2213",
                                        "errorLine":  3,
                                        "output":  "main.ouro:3:5: error CH2213: cannot store \"yes\" (string) into \u0027doorArmed\u0027 (bool)\n   |\n 3 |     doorArmed = \"yes\"\n   |     ^^^^^^^^^ string\n   |\n reason: \u0027doorArmed\u0027 has type bool, and a string value does not convert to it.\n   help: store a bool value, or keep the string value in a separate binding\n\n1 error\n",
                                        "cpp":  "// C++: error: cannot assign \u0027const char*\u0027 to \u0027bool\u0027\nbool doorArmed = false;\n",
                                        "cs":  "// C#: error CS0029: Cannot implicitly convert type \u0027string\u0027 to \u0027bool\u0027\nbool doorArmed = false;\n",
                                        "py":  "# Python allows dynamic rebinding; mypy flags type mismatch\ndoor_armed: bool = False\n"
                                    },
    "guide/operators-precedence":  {
                                       "title":  "Precedence: unary -, right-assoc **, \u003c\u003c at mul level, bitwise below +",
                                       "ouro":  "node main\n    powVal := -2 ** 2\n    rightChain := 2 ** 3 ** 2\n    shiftMul := 3 + 2 \u003c\u003c 1\n    bitAdd := 12 \u0026 4 + 8\n    [powVal, \" \", rightChain, \" \", shiftMul, \" \", bitAdd, \"\\n\"] -\u003c Print\nend\n",
                                       "output":  "4 512 7 12\n",
                                       "exit":  0,
                                       "cpp":  "#include \u003ccmath\u003e\n#include \u003ciostream\u003e\nint main() {\n    long long powVal = static_cast\u003clong long\u003e(std::pow(-2, 2));\n    long long rightChain = static_cast\u003clong long\u003e(std::pow(2, std::pow(3, 2)));\n    // Note: in C++ \u0027+\u0027 binds tighter than \u0027\u003c\u003c\u0027 (giving 10); in Ouroboros \u0027\u003c\u003c\u0027 shares \u0027*\u0027 precedence (giving 7)\n    long long shiftMul = 3 + (2 \u003c\u003c 1);\n    long long bitAdd = 12 \u0026 (4 + 8);\n    std::cout \u003c\u003c powVal \u003c\u003c \" \" \u003c\u003c rightChain \u003c\u003c \" \" \u003c\u003c shiftMul \u003c\u003c \" \" \u003c\u003c bitAdd \u003c\u003c \"\\n\";\n}\n",
                                       "cs":  "long powVal = (long)System.Math.Pow(-2, 2);\nlong rightChain = (long)System.Math.Pow(2, System.Math.Pow(3, 2));\n// In C# \u0027+\u0027 binds tighter than \u0027\u003c\u003c\u0027; Ouroboros puts \u0027\u003c\u003c\u0027 at \u0027*\u0027 precedence\nlong shiftMul = 3 + (2 \u003c\u003c 1);\nlong bitAdd = 12 \u0026 (4 + 8);\nSystem.Console.Write($\"{powVal} {rightChain} {shiftMul} {bitAdd}\\n\");\n",
                                       "py":  "pow_val = (-2) ** 2  # In Python, -2 ** 2 is -4; in Ouroboros unary \u0027-\u0027 binds tighter than \u0027**\u0027\nright_chain = 2 ** (3 ** 2)\nshift_mul = 3 + (2 \u003c\u003c 1)  # In Python \u0027+\u0027 binds tighter than \u0027\u003c\u003c\u0027\nbit_add = 12 \u0026 (4 + 8)\nprint(f\"{pow_val} {right_chain} {shift_mul} {bit_add}\\n\", end=\"\")\n"
                                   },
    "guide/operators-strings-logic":  {
                                          "title":  "Ordinal string comparison and short-circuit logic",
                                          "ouro":  "node main\n    prefix := \"Gate-\"\n    label := prefix + \"B\"\n    upperBeforeLower := \"B\" \u003c \"a\"\n    hasAccess := (label == \"Gate-B\") and not (10 \u003c 2)\n    [label, \" upper\u003clower=\", upperBeforeLower, \" access=\", hasAccess, \"\\n\"] -\u003c Print\nend\n",
                                          "output":  "Gate-B upper\u003clower=true access=true\n",
                                          "exit":  0,
                                          "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    std::string label = std::string(\"Gate-\") + \"B\";\n    bool u = std::string(\"B\") \u003c \"a\";\n    bool ok = (label == \"Gate-B\") \u0026\u0026 !(10 \u003c 2);\n    std::cout \u003c\u003c label \u003c\u003c \" upper\u003clower=\" \u003c\u003c (u ? \"true\" : \"false\") \u003c\u003c \" access=\" \u003c\u003c (ok ? \"true\" : \"false\") \u003c\u003c \"\\n\";\n}\n",
                                          "cs":  "string label = \"Gate-\" + \"B\";\nbool u = string.CompareOrdinal(\"B\", \"a\") \u003c 0;\nbool ok = (label == \"Gate-B\") \u0026\u0026 !(10 \u003c 2);\nSystem.Console.Write($\"{label} upper\u003clower={(u ? \"true\" : \"false\")} access={(ok ? \"true\" : \"false\")}\\n\");\n",
                                          "py":  "label = \"Gate-\" + \"B\"\nu = \"B\" \u003c \"a\"\nok = (label == \"Gate-B\") and not (10 \u003c 2)\nprint(f\"{label} upper\u003clower={\u0027true\u0027 if u else \u0027false\u0027} access={\u0027true\u0027 if ok else \u0027false\u0027}\\n\", end=\"\")\n"
                                      },
    "guide/operators-bitwise":  {
                                    "title":  "Bitwise flags with \u0026, |, ^, \u003c\u003c, \u003e\u003e",
                                    "ouro":  "node main\n    baseFlags := 1 \u003c\u003c 2\n    withRead := baseFlags | 1\n    toggled := withRead ^ 4\n    masked := (withRead \u0026 5) \u003e\u003e 2\n    [withRead, \" \", toggled, \" \", masked, \"\\n\"] -\u003c Print\nend\n",
                                    "output":  "5 1 1\n",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long baseFlags = 1 \u003c\u003c 2;\n    long long withRead = baseFlags | 1;\n    long long toggled = withRead ^ 4;\n    long long masked = (withRead \u0026 5) \u003e\u003e 2;\n    std::cout \u003c\u003c withRead \u003c\u003c \" \" \u003c\u003c toggled \u003c\u003c \" \" \u003c\u003c masked \u003c\u003c \"\\n\";\n}\n",
                                    "cs":  "long baseFlags = 1 \u003c\u003c 2;\nlong withRead = baseFlags | 1;\nlong toggled = withRead ^ 4;\nlong masked = (withRead \u0026 5) \u003e\u003e 2;\nSystem.Console.Write($\"{withRead} {toggled} {masked}\\n\");\n",
                                    "py":  "base_flags = 1 \u003c\u003c 2\nwith_read = base_flags | 1\ntoggled = with_read ^ 4\nmasked = (with_read \u0026 5) \u003e\u003e 2\nprint(f\"{with_read} {toggled} {masked}\\n\", end=\"\")\n"
                                },
    "guide/wiring-single-fork":  {
                                     "title":  "Single -\u003e and fork -\u003c input wiring",
                                     "ouro":  "node DoubleTemp In[degC] Out[doubled]\n    doubled := degC * 2\nend\n\nnode SpanDelta In[lowC, highC] Out[span]\n    span := highC - lowC\nend\n\nnode main\n    doubled := 14 -\u003e DoubleTemp\n    span := [12, 29] -\u003c SpanDelta\n    [\"2x=\", doubled, \" span=\", span, \"\\n\"] -\u003c Print\nend\n",
                                     "output":  "2x=28 span=17\n",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\nlong long doubleTemp(long long degC) { return degC * 2; }\nlong long spanDelta(long long lowC, long long highC) { return highC - lowC; }\nint main() { std::cout \u003c\u003c \"2x=\" \u003c\u003c doubleTemp(14) \u003c\u003c \" span=\" \u003c\u003c spanDelta(12, 29) \u003c\u003c \"\\n\"; }\n",
                                     "cs":  "long DoubleTemp(long degC) =\u003e degC * 2;\nlong SpanDelta(long lowC, long highC) =\u003e highC - lowC;\nSystem.Console.Write($\"2x={DoubleTemp(14)} span={SpanDelta(12, 29)}\\n\");\n",
                                     "py":  "def double_temp(deg_c): return deg_c * 2\ndef span_delta(low_c, high_c): return high_c - low_c\nprint(f\"2x={double_temp(14)} span={span_delta(12, 29)}\\n\", end=\"\")\n"
                                 },
    "guide/wiring-take-forkout":  {
                                      "title":  "Single \u003c- and fork \u003e- output wiring from zero-arg nodes",
                                      "ouro":  "node NextTicket Out[ticketNo]\n    ticketNo := 408\nend\n\nnode SplitRoom Out[wing, desk]\n    wing := \"North\"\n    desk := 12\nend\n\nnode main\n    num := 0\n    num \u003c- NextTicket\n    w := \"\"\n    d := 0\n    SplitRoom \u003e- [w, d]\n    [\"Ticket #\", num, \" -\u003e \", w, \"-\", d, \"\\n\"] -\u003c Print\nend\n",
                                      "output":  "Ticket #408 -\u003e North-12\n",
                                      "exit":  0,
                                      "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\n#include \u003ctuple\u003e\nlong long nextTicket() { return 408; }\nstd::pair\u003cstd::string, long long\u003e splitRoom() { return {\"North\", 12}; }\nint main() {\n    long long num = nextTicket();\n    auto [w, d] = splitRoom();\n    std::cout \u003c\u003c \"Ticket #\" \u003c\u003c num \u003c\u003c \" -\u003e \" \u003c\u003c w \u003c\u003c \"-\" \u003c\u003c d \u003c\u003c \"\\n\";\n}\n",
                                      "cs":  "long NextTicket() =\u003e 408;\n(string, long) SplitRoom() =\u003e (\"North\", 12);\nvar num = NextTicket();\nvar (w, d) = SplitRoom();\nSystem.Console.Write($\"Ticket #{num} -\u003e {w}-{d}\\n\");\n",
                                      "py":  "def next_ticket(): return 408\ndef split_room(): return \"North\", 12\nnum = next_ticket()\nw, d = split_room()\nprint(f\"Ticket #{num} -\u003e {w}-{d}\\n\", end=\"\")\n"
                                  },
    "guide/wiring-zeroarg-cache":  {
                                       "title":  "Zero-arg \u003c- caching vs \u003c~ fresh invocation",
                                       "ouro":  "seqId := 0\n\nnode NextSerial Out[serial]\n    seqId++\n    serial := seqId\nend\n\nnode main\n    first := 0\n    second := 0\n    first \u003c- NextSerial\n    second \u003c- NextSerial\n    serials := Int64 List[]\n    serials \u003c~ NextSerial\n    serials \u003c~ NextSerial\n    [\"cached=\", first, \",\", second, \"\\n\"] -\u003c Print\n    serials -\u003e Print\nend\n",
                                       "output":  "cached=1,1\nIndex 0 [2]\nIndex 1 [3]\n",
                                       "exit":  0,
                                       "cpp":  "#include \u003ciostream\u003e\n#include \u003coptional\u003e\n#include \u003cvector\u003e\nlong long seqId = 0;\nstd::optional\u003clong long\u003e cachedSerial;\nlong long nextSerial() { seqId++; return seqId; }\nlong long cachedNextSerial() { if (!cachedSerial) cachedSerial = nextSerial(); return *cachedSerial; }\nint main() {\n    long long first = cachedNextSerial(), second = cachedNextSerial();\n    std::vector\u003clong long\u003e serials{nextSerial(), nextSerial()};\n    std::cout \u003c\u003c \"cached=\" \u003c\u003c first \u003c\u003c \",\" \u003c\u003c second \u003c\u003c \"\\n\";\n    for (size_t i = 0; i \u003c serials.size(); ++i) std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\" \u003c\u003c serials[i] \u003c\u003c \"]\\n\";\n}\n",
                                       "cs":  "using System.Collections.Generic;\nlong seqId = 0; long? cachedSerial = null;\nlong NextSerial() { seqId++; return seqId; }\nlong CachedNextSerial() =\u003e cachedSerial ??= NextSerial();\nlong first = CachedNextSerial(), second = CachedNextSerial();\nvar serials = new List\u003clong\u003e { NextSerial(), NextSerial() };\nSystem.Console.Write($\"cached={first},{second}\\n\");\nfor (int i = 0; i \u003c serials.Count; i++) System.Console.Write($\"Index {i} [{serials[i]}]\\n\");\n",
                                       "py":  "seq_id = 0\ncached_serial = None\ndef next_serial():\n    global seq_id\n    seq_id += 1\n    return seq_id\ndef cached_next_serial():\n    global cached_serial\n    if cached_serial is None: cached_serial = next_serial()\n    return cached_serial\nfirst, second = cached_next_serial(), cached_next_serial()\nserials = [next_serial(), next_serial()]\nprint(f\"cached={first},{second}\\n\", end=\"\")\nfor i, v in enumerate(serials): print(f\"Index {i} [{v}]\\n\", end=\"\")\n"
                                   },
    "guide/wiring-arity-err":  {
                                   "title":  "Compile error feeding multiple inputs with -\u003e",
                                   "ouro":  "node SumPair In[x1, x2] Out[sum]\n    sum := x1 + x2\nend\n\nnode main\n    total := [10, 20] -\u003e SumPair\nend\n",
                                   "errorCode":  "CH2216",
                                   "errorLine":  6,
                                   "output":  "main.ouro:6:14: error CH2216: \u0027-\u003e\u0027 feeds a single value; use \u0027-\u003c\u0027 for multiple inputs\n   |\n 6 |     total := [10, 20] -\u003e SumPair\n   |              ^\n   |\n reason: \u0027-\u003e\u0027 carries exactly one value, but the left side supplies 2 values.\n   help: use \u0027-\u003c\u0027 for several values: [a, b] -\u003c Print\n\n1 error\n",
                                   "cpp":  "// Use \u0027-\u003c\u0027 when feeding multiple bracketed inputs\n",
                                   "cs":  "// Use \u0027-\u003c\u0027 when feeding multiple bracketed inputs\n",
                                   "py":  "# Use \u0027-\u003c\u0027 when feeding multiple bracketed inputs\n"
                               },
    "guide/guards-inline":  {
                                "title":  "Multi-arm guard assigning an already-declared binding",
                                "ouro":  "node main\n    examScore := 84\n    letter := \"\"\n    letter -[ examScore \u003e= 90 \u003c- \"A\" | examScore \u003e= 75 \u003c- \"B\" | true \u003c- \"C\" ]\n    [\"Grade: \", letter, \"\\n\"] -\u003c Print\nend\n",
                                "output":  "Grade: B\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    long long examScore = 84;\n    std::string letter = (examScore \u003e= 90) ? \"A\" : (examScore \u003e= 75) ? \"B\" : \"C\";\n    std::cout \u003c\u003c \"Grade: \" \u003c\u003c letter \u003c\u003c \"\\n\";\n}\n",
                                "cs":  "long examScore = 84;\nstring letter = examScore \u003e= 90 ? \"A\" : examScore \u003e= 75 ? \"B\" : \"C\";\nSystem.Console.Write($\"Grade: {letter}\\n\");\n",
                                "py":  "exam_score = 84\nletter = \"A\" if exam_score \u003e= 90 else (\"B\" if exam_score \u003e= 75 else \"C\")\nprint(f\"Grade: {letter}\\n\", end=\"\")\n"
                            },
    "guide/guards-statement":  {
                                   "title":  "Statement guard routing to nodes with fallback arm",
                                   "ouro":  "node VentValve\n    \"Venting pressure\\n\" -\u003e Print\nend\n\nnode SlowPump\n    \"Throttling pump\\n\" -\u003e Print\nend\n\nnode HoldSteady\n    \"Nominal\\n\" -\u003e Print\nend\n\nnode main\n    kpa := 95\n    -[ kpa \u003e 120 -\u003e VentValve | kpa \u003e 80 -\u003e SlowPump | HoldSteady ]-\nend\n",
                                   "output":  "Throttling pump\n",
                                   "exit":  0,
                                   "cpp":  "#include \u003ciostream\u003e\nvoid ventValve() { std::cout \u003c\u003c \"Venting pressure\\n\"; }\nvoid slowPump() { std::cout \u003c\u003c \"Throttling pump\\n\"; }\nvoid holdSteady() { std::cout \u003c\u003c \"Nominal\\n\"; }\nint main() { long long kpa = 95; if (kpa \u003e 120) ventValve(); else if (kpa \u003e 80) slowPump(); else holdSteady(); }\n",
                                   "cs":  "void VentValve() =\u003e System.Console.Write(\"Venting pressure\\n\");\nvoid SlowPump() =\u003e System.Console.Write(\"Throttling pump\\n\");\nvoid HoldSteady() =\u003e System.Console.Write(\"Nominal\\n\");\nlong kpa = 95;\nif (kpa \u003e 120) VentValve(); else if (kpa \u003e 80) SlowPump(); else HoldSteady();\n",
                                   "py":  "kpa = 95\nif kpa \u003e 120: print(\"Venting pressure\\n\", end=\"\")\nelif kpa \u003e 80: print(\"Throttling pump\\n\", end=\"\")\nelse: print(\"Nominal\\n\", end=\"\")\n"
                               },
    "guide/guards-exit-halt":  {
                                   "title":  "Statement guard calling Exit on fault",
                                   "ouro":  "node main\n    lineVoltage := -5\n    -[ lineVoltage \u003c 0 -\u003e Exit ]-\n    \"Power active\\n\" -\u003e Print\nend\n",
                                   "output":  "",
                                   "exit":  1,
                                   "cpp":  "#include \u003ccstdlib\u003e\n#include \u003ciostream\u003e\nint main() { long long lineVoltage = -5; if (lineVoltage \u003c 0) std::exit(1); std::cout \u003c\u003c \"Power active\\n\"; }\n",
                                   "cs":  "long lineVoltage = -5;\nif (lineVoltage \u003c 0) System.Environment.Exit(1);\nSystem.Console.Write(\"Power active\\n\");\n",
                                   "py":  "import sys\nline_voltage = -5\nif line_voltage \u003c 0: sys.exit(1)\nprint(\"Power active\\n\", end=\"\")\n"
                               },
    "guide/exit-codes":  {
                             "title":  "Stop with an error message and a status",
                             "ouro":  "node OutOfStock\n    \"no stock left\\n\" -\u003e PrintError\n    4 -\u003e Exit\nend\n\nnode main\n    stock := 0\n    \"checking stock\\n\" -\u003e Print\n    -[ stock == 0 -\u003e OutOfStock ]-\n    \"shipping\\n\" -\u003e Print\nend\n",
                             "output":  "checking stock\n",
                             "exit":  4,
                             "cpp":  "#include \u003ccstdlib\u003e\n#include \u003ciostream\u003e\nint main() {\n    long long stock = 0;\n    std::cout \u003c\u003c \"checking stock\\n\";\n    if (stock == 0) { std::cerr \u003c\u003c \"no stock left\\n\"; std::exit(4); }\n    std::cout \u003c\u003c \"shipping\\n\";\n}\n",
                             "cs":  "long stock = 0;\nSystem.Console.Write(\"checking stock\\n\");\nif (stock == 0)\n{\n    System.Console.Error.Write(\"no stock left\\n\");\n    System.Environment.Exit(4);\n}\nSystem.Console.Write(\"shipping\\n\");\n",
                             "py":  "import sys\nstock = 0\nprint(\"checking stock\\n\", end=\"\")\nif stock == 0:\n    print(\"no stock left\\n\", end=\"\", file=sys.stderr)\n    sys.exit(4)\nprint(\"shipping\\n\", end=\"\")\n"
                         },
    "guide/return-early":  {
        "title":  "Leave a node early with return",
        "ouro":  "node Validate In[string name, Int64 age] Out[string verdict]\n    verdict := \"name required\"\n    -[ name == \"\" -\u003e return ]-\n    verdict = \"age must be positive\"\n    -[ age \u003c 0 -\u003e return ]-\n    verdict = \"ok\"\nend\n\nnode main\n    a := [\"\", 3] -\u003c Validate\n    b := [\"Ann\", -1] -\u003c Validate\n    c := [\"Ann\", 30] -\u003c Validate\n    [a, \"\\n\", b, \"\\n\", c, \"\\n\"] -\u003c Print\nend\n",
        "output":  "name required\nage must be positive\nok\n",
        "exit":  0,
        "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nstd::string validate(const std::string\u0026 name, long long age) {\n    std::string verdict = \"name required\";\n    if (name == \"\") return verdict;\n    verdict = \"age must be positive\";\n    if (age \u003c 0) return verdict;\n    verdict = \"ok\";\n    return verdict;\n}\nint main() {\n    std::cout \u003c\u003c validate(\"\", 3) \u003c\u003c \"\\n\" \u003c\u003c validate(\"Ann\", -1) \u003c\u003c \"\\n\" \u003c\u003c validate(\"Ann\", 30) \u003c\u003c \"\\n\";\n}\n",
        "cs":  "static string Validate(string name, long age)\n{\n    var verdict = \"name required\";\n    if (name == \"\") return verdict;\n    verdict = \"age must be positive\";\n    if (age \u003c 0) return verdict;\n    verdict = \"ok\";\n    return verdict;\n}\n\nSystem.Console.Write($\"{Validate(\"\", 3)}\\n{Validate(\"Ann\", -1)}\\n{Validate(\"Ann\", 30)}\\n\");\n",
        "py":  "def validate(name, age):\n    verdict = \"name required\"\n    if name == \"\":\n        return verdict\n    verdict = \"age must be positive\"\n    if age \u003c 0:\n        return verdict\n    verdict = \"ok\"\n    return verdict\n\nprint(validate(\"\", 3))\nprint(validate(\"Ann\", -1))\nprint(validate(\"Ann\", 30))\n"
    },
    "errors/ch2287-return-before-output":  {
        "title":  "CH2287: return before an output has a value",
        "ouro":  "node Pick In[Int64 n] Out[Int64 r]\n    -[ n \u003c 0 -\u003e return ]-\n    r := n\nend\n\nnode main\n    v := 1 -\u003e Pick\nend\n",
        "errorCode":  "CH2287",
        "errorLine":  2,
        "output":  "main.ouro:2:8: error CH2287: \u0027return\u0027 leaves output \u0027r\u0027 of \u0027Pick\u0027 without a value\n   |\n 2 |     -[ n \u003c 0 -\u003e return ]-\n   |        ^\n   |\n reason: A \u0027return\u0027 completes the node with its outputs as they are, and \u0027r\u0027 has no value yet at\n         this point (a declaration further down does not count).\n   help: give \u0027r\u0027 a value before the return: r := 0\n\n1 error\n",
        "cpp":  "// C++ lets a function return before its result is set; here the output must have a value before the return\n",
        "cs":  "// C# reports CS0165 for a result that is not assigned before the return\n",
        "py":  "# Python returns None when a return comes before the value is set\n"
    },
    "guide/enum-states":  {
        "title":  "Name a fixed set of states with an enum node",
        "ouro":  "enum node Light\n    Red\n    Yellow\n    Green\nend\n\nnode Next In[Light current] Out[Light result]\n    result := Light.Red\n    result -[ current == Light.Red \u003c- Light.Green | current == Light.Green \u003c- Light.Yellow ]\nend\n\nnode main\n    light := Light.Red\n    ~[i := 0]~[i \u003c 4]~[i++]~\u003e\n        code := light -\u003e Int64\n        [light, \" (\", code, \")\\n\"] -\u003c Print\n        following := light -\u003e Next\n        light = following\n    end\nend\n",
        "output":  "Red (0)\nGreen (2)\nYellow (1)\nRed (0)\n",
        "exit":  0,
        "cpp":  "#include \u003ciostream\u003e\nenum class Light { Red, Yellow, Green };\nconst char* Name(Light l) {\n    switch (l) {\n        case Light::Red: return \"Red\";\n        case Light::Yellow: return \"Yellow\";\n        default: return \"Green\";\n    }\n}\nLight Next(Light current) {\n    Light result = Light::Red;\n    if (current == Light::Red) result = Light::Green;\n    else if (current == Light::Green) result = Light::Yellow;\n    return result;\n}\nint main() {\n    Light light = Light::Red;\n    for (int i = 0; i \u003c 4; i++) {\n        std::cout \u003c\u003c Name(light) \u003c\u003c \" (\" \u003c\u003c static_cast\u003cint\u003e(light) \u003c\u003c \")\\n\";\n        light = Next(light);\n    }\n}",
        "cs":  "var light = Light.Red;\nfor (var i = 0; i \u003c 4; i++)\n{\n    System.Console.Write($\"{light} ({(int)light})\\n\");\n    light = Next(light);\n}\n\nstatic Light Next(Light current)\n{\n    var result = Light.Red;\n    if (current == Light.Red) result = Light.Green;\n    else if (current == Light.Green) result = Light.Yellow;\n    return result;\n}\n\nenum Light { Red, Yellow, Green }",
        "py":  "from enum import IntEnum\n\nclass Light(IntEnum):\n    Red = 0\n    Yellow = 1\n    Green = 2\n\ndef next_light(current):\n    result = Light.Red\n    if current == Light.Red:\n        result = Light.Green\n    elif current == Light.Green:\n        result = Light.Yellow\n    return result\n\nlight = Light.Red\nfor i in range(4):\n    print(f\"{light.name} ({int(light)})\")\n    light = next_light(light)"
    },
    "errors/ch2291-unknown-enum-member":  {
        "title":  "CH2291: a member the enum does not declare",
        "ouro":  "enum node Light\n    Red\n    Green\nend\n\nnode main\n    x := Light.Blue\n    x -\u003e Print\nend\n",
        "errorCode":  "CH2291",
        "errorLine":  7,
        "output":  "main.ouro:7:15: error CH2291: enum \u0027Light\u0027 has no member \u0027Blue\u0027\n   |\n 7 |     x := Light.Blue\n   |               ^\n   |\n reason: \u0027Light.Blue\u0027 names a member that \u0027Light\u0027 does not declare. Its members are: Red, Green.\n   help: use one of its members, for example Light.Red\n\n1 error\n",
        "cpp":  "// C++ rejects an enumerator the enum does not declare: no member named \u0027Blue\u0027 in \u0027Light\u0027\n",
        "cs":  "// C# reports CS0117 for a member the enum does not declare\n",
        "py":  "# Python raises AttributeError at run time for a member the enum does not have\n"
    },
    "errors/ch2294-enum-ordering":  {
        "title":  "CH2294: ordering and arithmetic are not defined for enum values",
        "ouro":  "enum node Light\n    Red\n    Green\nend\n\nnode main\n    r := Light.Red \u003c Light.Green\n    r -\u003e Print\nend\n",
        "errorCode":  "CH2294",
        "errorLine":  7,
        "output":  "main.ouro:7:20: error CH2294: operator \u0027\u003c\u0027 is not defined for enum values (Light and Light)\n   |\n 7 |     r := Light.Red \u003c Light.Green\n   |                    ^\n   |\n reason: Enum values compare with == and != against a value of the same enum. They take no\n         arithmetic, ordering, logic or negation, and they never compare with another type.\n   help: compare two values of the same enum, or convert one to its number first: value -\u003e Int64\n\n1 error\n",
        "cpp":  "// C++ lets enum class values compare with \u003c; here only == and != are defined\n",
        "cs":  "// C# lets enum values compare with \u003c; here only == and != are defined\n",
        "py":  "# Python Enum members cannot be ordered with \u003c unless they are an IntEnum\n"
    },
    "guide/result-safe-divide":  {
        "title":  "Return a value or an error message with a Result",
        "ouro":  "node SafeDivide In[a, b] Out[Int64 Result r]\n    r := \"divide by zero\" -\u003e Err\n    -[ b == 0 -\u003e return ]-\n    r = a / b -\u003e Ok\nend\n\nnode main\n    good := [84, 2] -\u003c SafeDivide\n    bad := [1, 0] -\u003c SafeDivide\n    amount := 0 -\u003e good.ValueOr\n    [good.IsOk, \" \", amount, \" \", bad.IsOk, \" \", bad.Error, \"\\n\"] -\u003c Print\nend\n",
        "output":  "true 42 false divide by zero\n",
        "exit":  0,
        "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nstruct Result { bool isOk; long long value; std::string error; };\nResult SafeDivide(long long a, long long b) {\n    if (b == 0) return {false, 0, \"divide by zero\"};\n    return {true, a / b, \"\"};\n}\nint main() {\n    auto good = SafeDivide(84, 2);\n    auto bad = SafeDivide(1, 0);\n    long long amount = good.isOk ? good.value : 0;\n    std::cout \u003c\u003c (good.isOk ? \"true\" : \"false\") \u003c\u003c \" \" \u003c\u003c amount \u003c\u003c \" \" \u003c\u003c (bad.isOk ? \"true\" : \"false\") \u003c\u003c \" \" \u003c\u003c bad.error \u003c\u003c \"\\n\";\n}",
        "cs":  "(bool IsOk, long Value, string Error) SafeDivide(long a, long b) =\u003e\n    b == 0 ? (false, 0, \"divide by zero\") : (true, a / b, \"\");\n\nvar good = SafeDivide(84, 2);\nvar bad = SafeDivide(1, 0);\nvar amount = good.IsOk ? good.Value : 0;\nSystem.Console.Write($\"{good.IsOk.ToString().ToLower()} {amount} {bad.IsOk.ToString().ToLower()} {bad.Error}\\n\");",
        "py":  "def safe_divide(a, b):\n    if b == 0:\n        return (False, 0, \"divide by zero\")\n    return (True, a // b, \"\")\n\ngood = safe_divide(84, 2)\nbad = safe_divide(1, 0)\namount = good[1] if good[0] else 0\nprint(str(good[0]).lower(), amount, str(bad[0]).lower(), bad[2])"
    },
    "guide/result-pass-error-up":  {
        "title":  "Pass an error up through several nodes",
        "ouro":  "node Half In[Int64 n] Out[Int64 Result r]\n    r := \"odd\" -\u003e Err\n    -[ n % 2 != 0 -\u003e return ]-\n    r = n / 2 -\u003e Ok\nend\n\nnode Quarter In[Int64 n] Out[Int64 Result r]\n    r := \"not divisible by four\" -\u003e Err\n    first := n -\u003e Half\n    -[ first.IsOk == false -\u003e return ]-\n    second := first.Value -\u003e Half\n    -[ second.IsOk == false -\u003e return ]-\n    r = second\nend\n\nnode main\n    a := 20 -\u003e Quarter\n    b := 6 -\u003e Quarter\n    [a.Value, \" \", b.Error, \"\\n\"] -\u003c Print\nend\n",
        "output":  "5 not divisible by four\n",
        "exit":  0,
        "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nstruct Result { bool isOk; long long value; std::string error; };\nResult Half(long long n) {\n    if (n % 2 != 0) return {false, 0, \"odd\"};\n    return {true, n / 2, \"\"};\n}\nResult Quarter(long long n) {\n    auto first = Half(n);\n    if (!first.isOk) return {false, 0, \"not divisible by four\"};\n    auto second = Half(first.value);\n    if (!second.isOk) return {false, 0, \"not divisible by four\"};\n    return second;\n}\nint main() {\n    auto a = Quarter(20);\n    auto b = Quarter(6);\n    std::cout \u003c\u003c a.value \u003c\u003c \" \" \u003c\u003c b.error \u003c\u003c \"\\n\";\n}",
        "cs":  "(bool IsOk, long Value, string Error) Half(long n) =\u003e\n    n % 2 != 0 ? (false, 0, \"odd\") : (true, n / 2, \"\");\n\n(bool IsOk, long Value, string Error) Quarter(long n)\n{\n    var first = Half(n);\n    if (!first.IsOk) return (false, 0, \"not divisible by four\");\n    var second = Half(first.Value);\n    if (!second.IsOk) return (false, 0, \"not divisible by four\");\n    return second;\n}\n\nvar a = Quarter(20);\nvar b = Quarter(6);\nSystem.Console.Write($\"{a.Value} {b.Error}\\n\");",
        "py":  "def half(n):\n    if n % 2 != 0:\n        return (False, 0, \"odd\")\n    return (True, n // 2, \"\")\n\ndef quarter(n):\n    first = half(n)\n    if not first[0]:\n        return (False, 0, \"not divisible by four\")\n    second = half(first[1])\n    if not second[0]:\n        return (False, 0, \"not divisible by four\")\n    return second\n\na = quarter(20)\nb = quarter(6)\nprint(a[1], b[2])"
    },
    "errors/ch2303-err-without-a-type":  {
        "title":  "CH2303: an error message needs a Result place to go into",
        "ouro":  "node main\n    failure := \"disk full\" -\u003e Err\n    failure.IsOk -\u003e Print\nend\n",
        "errorCode":  "CH2303",
        "errorLine":  2,
        "output":  "main.ouro:2:16: error CH2303: \u0027Err\u0027 needs a place that says which result type it is\n   |\n 2 |     failure := \"disk full\" -\u003e Err\n   |                ^^^^^^^^^^^\n   |\n reason: An error carries no value, so its type comes from the binding, port or guard target it is\n         stored into.\n   help: declare the type: Int64 Result r := \"divide by zero\" -\u003e Err\n\n1 error\n",
        "cpp":  "// C++ has no untyped error value; std::unexpected must be converted to a named expected type\n",
        "cs":  "// C# has no untyped error value; a tuple or Result type must be named before it holds an error\n",
        "py":  "# Python needs no declared type; an error is just a value such as an exception or a tuple\n"
    },
    "errors/ch2304-print-a-result":  {
        "title":  "CH2304: a whole Result cannot be printed",
        "ouro":  "node main\n    Int64 Result r := 5 -\u003e Ok\n    r -\u003e Print\nend\n",
        "errorCode":  "CH2304",
        "errorLine":  3,
        "output":  "main.ouro:3:5: error CH2304: Int64 Result cannot be printed as a whole\n   |\n 3 |     r -\u003e Print\n   |     ^\n   |\n reason: A result has no text form. Print one of its members instead.\n   help: print what you need: [r.IsOk, \" \", r.Error, \"\\n\"] -\u003c Print\n\n1 error\n",
        "cpp":  "// C++ cannot print a struct with \u003c\u003c unless an operator is written for it\n",
        "cs":  "// C# prints a tuple through ToString; here a Result has no text form\n",
        "py":  "# Python prints the repr of a tuple; here a Result has no text form\n"
    },
    "guide/node-value-adder":  {
        "title":  "Pass behaviour to a node with a node value",
        "ouro":  "node MakeAdder In[Int64 n] Out[node adder]\n    adder := node In[Int64 x] Out[Int64 y]\n        y := x + n\n    end\nend\n\nnode ApplyTwice In[node f, Int64 value] Out[Int64 result]\n    once := value -\u003e f\n    result := once -\u003e f\nend\n\nnode main\n    addFive := 5 -\u003e MakeAdder\n    r1 := 3 -\u003e addFive\n\n    square := node In[Int64 x] Out[Int64 y]\n        y := x * x\n    end\n    r2 := [square, 3] -\u003c ApplyTwice\n\n    calls := 0\n    counter := node In[Int64 by] Out[Int64 total]\n        calls = calls + by\n        total := calls\n    end\n    a := 1 -\u003e counter\n    b := 1 -\u003e counter\n    [r1, \"\\n\", r2, \"\\n\", calls, \"\\n\"] -\u003c Print\nend\n",
        "output":  "8\n81\n2\n",
        "exit":  0,
        "cpp":  "#include \u003cfunctional\u003e\n#include \u003ciostream\u003e\nstd::function\u003clong long(long long)\u003e MakeAdder(long long n) {\n    return [n](long long x) { return x + n; };\n}\nlong long ApplyTwice(std::function\u003clong long(long long)\u003e f, long long value) {\n    return f(f(value));\n}\nint main() {\n    auto addFive = MakeAdder(5);\n    long long r1 = addFive(3);\n    long long r2 = ApplyTwice([](long long x) { return x * x; }, 3);\n    long long calls = 0;\n    auto counter = [\u0026calls](long long by) { calls += by; return calls; };\n    counter(1);\n    counter(1);\n    std::cout \u003c\u003c r1 \u003c\u003c \"\\n\" \u003c\u003c r2 \u003c\u003c \"\\n\" \u003c\u003c calls \u003c\u003c \"\\n\";\n}",
        "cs":  "Func\u003clong, long\u003e MakeAdder(long n) =\u003e x =\u003e x + n;\nlong ApplyTwice(Func\u003clong, long\u003e f, long value) =\u003e f(f(value));\n\nvar addFive = MakeAdder(5);\nvar r1 = addFive(3);\nvar r2 = ApplyTwice(x =\u003e x * x, 3);\nlong calls = 0;\nFunc\u003clong, long\u003e counter = by =\u003e { calls += by; return calls; };\ncounter(1);\ncounter(1);\nSystem.Console.Write($\"{r1}\\n{r2}\\n{calls}\\n\");",
        "py":  "def make_adder(n):\n    return lambda x: x + n\n\ndef apply_twice(f, value):\n    return f(f(value))\n\nadd_five = make_adder(5)\nr1 = add_five(3)\nr2 = apply_twice(lambda x: x * x, 3)\ncalls = 0\ndef counter(by):\n    global calls\n    calls += by\n    return calls\ncounter(1)\ncounter(1)\nprint(r1)\nprint(r2)\nprint(calls)"
    },
    "guide/node-value-compose-and-counter":  {
        "title":  "Compose two node values and keep a counter in a returned one",
        "ouro":  "node Compose In[node f, node g] Out[node h]\n    h := node In[Int64 x] Out[Int64 y]\n        a := x -\u003e f\n        y := a -\u003e g\n    end\nend\n\nnode Counter In[Int64 start] Out[node next]\n    next := node In[Int64 by] Out[Int64 value]\n        start = start + by\n        value := start\n    end\nend\n\nnode main\n    inc := node In[Int64 x] Out[Int64 y]\n        y := x + 1\n    end\n    dbl := node In[Int64 x] Out[Int64 y]\n        y := x * 2\n    end\n    both := [inc, dbl] -\u003c Compose\n    r := 5 -\u003e both\n    c := 10 -\u003e Counter\n    c1 := 1 -\u003e c\n    c2 := 5 -\u003e c\n    [r, \"\\n\", c1, \" \", c2, \"\\n\"] -\u003c Print\nend\n",
        "output":  "12\n11 16\n",
        "exit":  0,
        "cpp":  "#include \u003cfunctional\u003e\n#include \u003ciostream\u003e\nusing Fn = std::function\u003clong long(long long)\u003e;\nFn Compose(Fn f, Fn g) {\n    return [f, g](long long x) { return g(f(x)); };\n}\nFn Counter(long long start) {\n    return [start](long long by) mutable { start += by; return start; };\n}\nint main() {\n    Fn inc = [](long long x) { return x + 1; };\n    Fn dbl = [](long long x) { return x * 2; };\n    auto both = Compose(inc, dbl);\n    long long r = both(5);\n    auto c = Counter(10);\n    long long c1 = c(1);\n    long long c2 = c(5);\n    std::cout \u003c\u003c r \u003c\u003c \"\\n\" \u003c\u003c c1 \u003c\u003c \" \" \u003c\u003c c2 \u003c\u003c \"\\n\";\n}",
        "cs":  "Func\u003clong, long\u003e Compose(Func\u003clong, long\u003e f, Func\u003clong, long\u003e g) =\u003e x =\u003e g(f(x));\nFunc\u003clong, long\u003e Counter(long start) =\u003e by =\u003e { start += by; return start; };\n\nFunc\u003clong, long\u003e inc = x =\u003e x + 1;\nFunc\u003clong, long\u003e dbl = x =\u003e x * 2;\nvar both = Compose(inc, dbl);\nvar r = both(5);\nvar c = Counter(10);\nvar c1 = c(1);\nvar c2 = c(5);\nSystem.Console.Write($\"{r}\\n{c1} {c2}\\n\");",
        "py":  "def compose(f, g):\n    return lambda x: g(f(x))\n\ndef counter(start):\n    def step(by):\n        nonlocal start\n        start += by\n        return start\n    return step\n\nboth = compose(lambda x: x + 1, lambda x: x * 2)\nr = both(5)\nc = counter(10)\nc1 = c(1)\nc2 = c(5)\nprint(r)\nprint(c1, c2)"
    },
    "errors/ch2306-node-value-without-an-input":  {
        "title":  "CH2306: a node value needs an input port",
        "ouro":  "node main\n    f := node Out[Int64 y]\n        y := 1\n    end\n    r := 1 -\u003e f\nend\n",
        "errorCode":  "CH2306",
        "errorLine":  2,
        "output":  "main.ouro:2:10: error CH2306: a node value needs at least one In port\n   |\n 2 |     f := node Out[Int64 y]\n   |          ^^^^\n   |\n reason: A node value is called with a wire, and a wire carries at least one value; a node with no\n         In port would run once and keep its result.\n   help: give it an input: node In[Int64 x] Out[Int64 y]\n\n1 error\n",
        "cpp":  "// C++ lambdas may take no parameters; here a node value needs at least one In port\n",
        "cs":  "// C# lambdas may take no parameters; here a node value needs at least one In port\n",
        "py":  "# Python lambdas may take no parameters; here a node value needs at least one In port\n"
    },
    "errors/ch2309-node-value-reassigned":  {
        "title":  "CH2309: a binding of a node value is not reassigned",
        "ouro":  "node main\n    f := node In[Int64 x] Out[Int64 y]\n        y := x\n    end\n    g := node In[Int64 x] Out[Int64 y]\n        y := x + 1\n    end\n    f = g\nend\n",
        "errorCode":  "CH2309",
        "errorLine":  8,
        "output":  "main.ouro:8:5: error CH2309: \u0027f\u0027 holds a node value and cannot be changed\n   |\n 8 |     f = g\n   |     ^\n   |\n reason: A binding of a node value is fixed when it is declared, so every call through it reaches\n         the same node.\n   help: declare another binding for the other node value\n\n1 error\n",
        "cpp":  "// C++ cannot give an auto variable a different lambda; a std::function can be reassigned\n",
        "cs":  "// C# lets a Func variable be reassigned; here a node value binding is fixed\n",
        "py":  "# Python lets a name be rebound to another function; here a node value binding is fixed\n"
    },
    "errors/ch2310-print-a-node-value":  {
        "title":  "CH2310: a node value is not a plain value",
        "ouro":  "node main\n    f := node In[Int64 x] Out[Int64 y]\n        y := x\n    end\n    f -\u003e Print\nend\n",
        "errorCode":  "CH2310",
        "errorLine":  5,
        "output":  "main.ouro:5:5: error CH2310: a node value cannot be used as a plain value\n   |\n 5 |     f -\u003e Print\n   |     ^\n   |\n reason: A node value can be bound to a name, passed in an In port of a node, returned in an Out\n         port typed node, and called with -\u003e or -\u003c. It has no other form.\n   help: call it with a wire: 3 -\u003e addFive\n\n1 error\n",
        "cpp":  "// C++ cannot print a lambda with \u003c\u003c\n",
        "cs":  "// C# prints only the type name of a Func; here a node value has no text form\n",
        "py":  "# Python prints a function\u0027s repr; here a node value has no text form\n"
    },
    "guide/list-queries":  {
        "title":  "Filter, map, test, total and order a list",
        "ouro":  "node main\n    temps := Int64 List[18, 25, 31, 22, 35, 12]\n\n    isHot := node In[Int64 t] Out[bool ok]\n        ok := t \u003e 20\n    end\n    isAbove30 := node In[Int64 t] Out[bool ok]\n        ok := t \u003e 30\n    end\n    twice := node In[Int64 t] Out[Int64 doubled]\n        doubled := t * 2\n    end\n\n    hot := isHot -\u003e temps.Where\n    hot.Sort\n    hot.Reverse\n    hotText := [\",\", hot] -\u003c Join\n    average := [temps.Average, \"F1\"] -\u003c Format\n    anyAbove30 := isAbove30 -\u003e temps.Any\n    doubledList := twice -\u003e temps.Select\n    doubledText := [\",\", doubledList] -\u003c Join\n    [hotText, \"\\n\", temps.Sum, \"\\n\", temps.Max, \"\\n\", average, \"\\n\", anyAbove30, \"\\n\", doubledText, \"\\n\"] -\u003c Print\nend\n",
        "output":  "35,31,25,22\n143\n35\n23.8\ntrue\n36,50,62,44,70,24\n",
        "exit":  0,
        "cpp":  "#include \u003calgorithm\u003e\n#include \u003ciomanip\u003e\n#include \u003ciostream\u003e\n#include \u003cnumeric\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003clong long\u003e temps{18, 25, 31, 22, 35, 12};\n    std::vector\u003clong long\u003e hot;\n    std::copy_if(temps.begin(), temps.end(), std::back_inserter(hot), [](long long t) { return t \u003e 20; });\n    std::sort(hot.begin(), hot.end(), std::greater\u003clong long\u003e());\n    for (size_t i = 0; i \u003c hot.size(); i++) std::cout \u003c\u003c (i ? \",\" : \"\") \u003c\u003c hot[i];\n    long long sum = std::accumulate(temps.begin(), temps.end(), 0LL);\n    std::cout \u003c\u003c \"\\n\" \u003c\u003c sum \u003c\u003c \"\\n\" \u003c\u003c *std::max_element(temps.begin(), temps.end()) \u003c\u003c \"\\n\";\n    std::cout \u003c\u003c std::fixed \u003c\u003c std::setprecision(1) \u003c\u003c (double)sum / temps.size() \u003c\u003c \"\\n\";\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c std::any_of(temps.begin(), temps.end(), [](long long t) { return t \u003e 30; }) \u003c\u003c \"\\n\";\n    for (size_t i = 0; i \u003c temps.size(); i++) std::cout \u003c\u003c (i ? \",\" : \"\") \u003c\u003c temps[i] * 2;\n    std::cout \u003c\u003c \"\\n\";\n}",
        "cs":  "var temps = new long[] { 18, 25, 31, 22, 35, 12 };\nvar hot = temps.Where(t =\u003e t \u003e 20).OrderByDescending(t =\u003e t).ToList();\nConsole.WriteLine(string.Join(\",\", hot));\nConsole.WriteLine(temps.Sum());\nConsole.WriteLine(temps.Max());\nConsole.WriteLine(temps.Average().ToString(\"F1\"));\nConsole.WriteLine(temps.Any(t =\u003e t \u003e 30) ? \"true\" : \"false\");\nConsole.WriteLine(string.Join(\",\", temps.Select(t =\u003e t * 2)));",
        "py":  "temps = [18, 25, 31, 22, 35, 12]\nhot = sorted([t for t in temps if t \u003e 20], reverse=True)\nprint(\",\".join(map(str, hot)))\nprint(sum(temps))\nprint(max(temps))\nprint(f\"{sum(temps) / len(temps):.1f}\")\nprint(\"true\" if any(t \u003e 30 for t in temps) else \"false\")\nprint(\",\".join(str(t * 2) for t in temps))"
    },
    "guide/list-sort-and-totals":  {
        "title":  "Sort a list in place and read its totals",
        "ouro":  "node main\n    names := string List[\"pear\", \"apple\", \"fig\"]\n    prices := Float64 List[2.5, 0.75, 1.25]\n    names.Sort\n    [names[0], \" \", names[2], \"\\n\"] -\u003c Print\n    [prices.Sum, \" \", prices.Max, \" \", prices.Min, \"\\n\"] -\u003c Print\n    names.Reverse\n    [names[0], \"\\n\"] -\u003c Print\nend\n",
        "output":  "apple pear\n4.5 2.5 0.75\npear\n",
        "exit":  0,
        "cpp":  "#include \u003calgorithm\u003e\n#include \u003ciostream\u003e\n#include \u003cnumeric\u003e\n#include \u003cstring\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003cstd::string\u003e names{\"pear\", \"apple\", \"fig\"};\n    std::vector\u003cdouble\u003e prices{2.5, 0.75, 1.25};\n    std::sort(names.begin(), names.end());\n    std::cout \u003c\u003c names[0] \u003c\u003c \" \" \u003c\u003c names[2] \u003c\u003c \"\\n\";\n    std::cout \u003c\u003c std::accumulate(prices.begin(), prices.end(), 0.0) \u003c\u003c \" \" \u003c\u003c *std::max_element(prices.begin(), prices.end()) \u003c\u003c \" \" \u003c\u003c *std::min_element(prices.begin(), prices.end()) \u003c\u003c \"\\n\";\n    std::reverse(names.begin(), names.end());\n    std::cout \u003c\u003c names[0] \u003c\u003c \"\\n\";\n}",
        "cs":  "var names = new List\u003cstring\u003e { \"pear\", \"apple\", \"fig\" };\nvar prices = new List\u003cdouble\u003e { 2.5, 0.75, 1.25 };\nnames.Sort(StringComparer.Ordinal);\nConsole.WriteLine($\"{names[0]} {names[2]}\");\nConsole.WriteLine($\"{prices.Sum()} {prices.Max()} {prices.Min()}\");\nnames.Reverse();\nConsole.WriteLine(names[0]);",
        "py":  "names = [\"pear\", \"apple\", \"fig\"]\nprices = [2.5, 0.75, 1.25]\nnames.sort()\nprint(names[0], names[2])\nprint(sum(prices), max(prices), min(prices))\nnames.reverse()\nprint(names[0])"
    },
    "errors/ch2314-where-needs-a-node-value":  {
        "title":  "CH2314: a list query needs a node value",
        "ouro":  "node main\n    scores := Int64 List[5, 3, 9]\n    kept := 4 -\u003e scores.Where\n    kept -\u003e Print\nend\n",
        "errorCode":  "CH2314",
        "errorLine":  3,
        "output":  "main.ouro:3:13: error CH2314: \u0027Where\u0027 needs a node value on its left, but found Int64\n   |\n 3 |     kept := 4 -\u003e scores.Where\n   |             ^ Int64\n   |\n reason: \u0027Where\u0027 calls a node for each element, so what is wired into it is a binding that holds a\n         node value, not a plain value or a named node.\n   help: bind a node value first: keep := node In[Int64 x] Out[bool ok] ok := x \u003e 0 end, then: big\n         := keep -\u003e scores.Where\n\n1 error\n",
        "cpp":  "// C++: std::copy_if(first, last, out, 4) is error: 4 is not callable.\n",
        "cs":  "// C#: scores.Where(4) is error CS1503: cannot convert from int to Func\u003cint, bool\u003e.\n",
        "py":  "# Python: [s for s in scores if 4(s)] is TypeError: \u0027int\u0027 object is not callable.\n"
    },
    "errors/ch2315-where-node-gives-no-bool":  {
        "title":  "CH2315: the node of Where must give a bool",
        "ouro":  "node main\n    scores := Int64 List[5, 3, 9]\n    double := node In[Int64 x] Out[Int64 y]\n        y := x * 2\n    end\n    kept := double -\u003e scores.Where\n    kept -\u003e Print\nend\n",
        "errorCode":  "CH2315",
        "errorLine":  6,
        "output":  "main.ouro:6:13: error CH2315: the node given to \u0027Where\u0027 must give a bool, but its Out port is Int64\n   |\n 6 |     kept := double -\u003e scores.Where\n   |             ^^^^^^ Int64\n   |\n reason: \u0027Where\u0027 keeps or counts the elements the node says yes to, and a yes is a bool.\n   help: write the Out port as a bool: node In[Int64 x] Out[bool ok]\n\n1 error\n",
        "cpp":  "// C++: std::copy_if with a predicate that returns int compiles; here the answer must be a bool.\n",
        "cs":  "// C#: scores.Where(x =\u003e x * 2) is error CS1503: cannot convert the lambda to Func\u003cint, bool\u003e.\n",
        "py":  "# Python: a filter keeps whatever is truthy; here the answer must be a bool.\n"
    },
    "errors/ch2316-sort-of-bools":  {
        "title":  "CH2316: Sort needs elements that can be put in order",
        "ouro":  "node main\n    flags := bool List[true, false]\n    flags.Sort\nend\n",
        "errorCode":  "CH2316",
        "errorLine":  3,
        "output":  "main.ouro:3:5: error CH2316: \u0027Sort\u0027 needs elements that can be put in order, but this list holds bool\n   |\n 3 |     flags.Sort\n   |     ^^^^^ bool\n   |\n reason: \u0027Sort\u0027 compares elements with \u0027\u003c\u0027, which works for numbers, char and string; bool has no\n         order.\n   help: keep a key in a list of numbers or strings and order that\n\n1 error\n",
        "cpp":  "// C++: std::sort on bool compiles; here bool has no order.\n",
        "cs":  "// C#: a List\u003cbool\u003e sorts with false before true; here bool has no order.\n",
        "py":  "# Python: sorted([True, False]) works; here bool has no order.\n"
    },
    "errors/ch2317-sum-of-strings":  {
        "title":  "CH2317: Sum needs a list of numbers",
        "ouro":  "node main\n    names := string List[\"a\", \"b\"]\n    total := names.Sum\n    total -\u003e Print\nend\n",
        "errorCode":  "CH2317",
        "errorLine":  3,
        "output":  "main.ouro:3:19: error CH2317: \u0027Sum\u0027 needs a list of numbers, but this list holds string\n   |\n 3 |     total := names.Sum\n   |                   ^ string\n   |\n reason: \u0027Sum\u0027 adds the elements, and only numbers can be added.\n   help: use a list of numbers: Int64 List[1, 2, 3]\n\n1 error\n",
        "cpp":  "// C++: std::accumulate over strings with a 0 start is error: no match for operator+.\n",
        "cs":  "// C#: names.Sum() is error CS1929: no Sum for IEnumerable\u003cstring\u003e.\n",
        "py":  "# Python: sum([\u0027a\u0027, \u0027b\u0027]) is TypeError: unsupported operand type(s) for +: \u0027int\u0027 and \u0027str\u0027.\n"
    },
    "guide/optional-find":  {
        "title":  "Return an index that may be missing with an optional",
        "ouro":  "node FindFirstOver In[Int64 List values, Int64 limit] Out[Int64? index]\n    index := none\n    ~[i := 0]~[i \u003c values.Count]~[i++]~\u003e\n        hit := values[i] \u003e limit\n        index -[ hit \u003c- i ]\n        -[ hit -\u003e break ]-\n    end\nend\n\nnode main\n    firstList := Int64 List[4, 8, 15]\n    secondList := Int64 List[4, 8]\n    index := [firstList, 10] -\u003c FindFirstOver\n    missing := [secondList, 10] -\u003c FindFirstOver\n    found := index ?? -1\n    hasValue := missing != none\n    fallback := missing ?? -1\n    [found, \"\\n\", hasValue, \"\\n\", fallback, \"\\n\"] -\u003c Print\nend\n",
        "output":  "2\nfalse\n-1\n",
        "exit":  0,
        "cpp":  "#include \u003ciostream\u003e\n#include \u003coptional\u003e\n#include \u003cvector\u003e\nstd::optional\u003clong long\u003e FindFirstOver(const std::vector\u003clong long\u003e\u0026 values, long long limit) {\n    for (size_t i = 0; i \u003c values.size(); i++) {\n        if (values[i] \u003e limit) return static_cast\u003clong long\u003e(i);\n    }\n    return std::nullopt;\n}\nint main() {\n    auto index = FindFirstOver({4, 8, 15}, 10);\n    auto missing = FindFirstOver({4, 8}, 10);\n    std::cout \u003c\u003c index.value_or(-1) \u003c\u003c \"\\n\" \u003c\u003c missing.has_value() \u003c\u003c \"\\n\" \u003c\u003c missing.value_or(-1) \u003c\u003c \"\\n\";\n}",
        "cs":  "long? FindFirstOver(long[] values, long limit)\n{\n    for (var i = 0; i \u003c values.Length; i++)\n    {\n        if (values[i] \u003e limit) return i;\n    }\n    return null;\n}\n\nlong? index = FindFirstOver([4, 8, 15], 10);\nlong? missing = FindFirstOver([4, 8], 10);\nSystem.Console.Write($\"{index ?? -1}\\n{(missing != null).ToString().ToLower()}\\n{missing ?? -1}\\n\");",
        "py":  "def find_first_over(values, limit):\n    for i, v in enumerate(values):\n        if v \u003e limit:\n            return i\n    return None\n\nindex = find_first_over([4, 8, 15], 10)\nmissing = find_first_over([4, 8], 10)\nprint(index if index is not None else -1)\nprint(str(missing is not None).lower())\nprint(missing if missing is not None else -1)"
    },
    "guide/optional-members":  {
        "title":  "Read a member through an optional with ?. and fall back with ??",
        "ouro":  "node main\n    string? nickname := \"Sam\"\n    string? middle := none\n    a := nickname?.Length ?? 0\n    b := middle?.Length ?? 0\n    c := nickname?.ToUpper ?? \"-\"\n    [a, \" \", b, \" \", c, \" \", middle, \"\\n\"] -\u003c Print\nend\n",
        "output":  "3 0 SAM none\n",
        "exit":  0,
        "cpp":  "#include \u003calgorithm\u003e\n#include \u003ciostream\u003e\n#include \u003coptional\u003e\n#include \u003cstring\u003e\nint main() {\n    std::optional\u003cstd::string\u003e nickname = \"Sam\";\n    std::optional\u003cstd::string\u003e middle;\n    auto a = nickname ? nickname-\u003esize() : 0;\n    auto b = middle ? middle-\u003esize() : 0;\n    std::string c = \"-\";\n    if (nickname) { c = *nickname; std::transform(c.begin(), c.end(), c.begin(), ::toupper); }\n    std::cout \u003c\u003c a \u003c\u003c \" \" \u003c\u003c b \u003c\u003c \" \" \u003c\u003c c \u003c\u003c \" none\\n\";\n}",
        "cs":  "string? nickname = \"Sam\";\nstring? middle = null;\nvar a = nickname?.Length ?? 0;\nvar b = middle?.Length ?? 0;\nvar c = nickname?.ToUpper() ?? \"-\";\nSystem.Console.Write($\"{a} {b} {c} {middle ?? \"none\"}\\n\");",
        "py":  "nickname = \"Sam\"\nmiddle = None\na = len(nickname) if nickname is not None else 0\nb = len(middle) if middle is not None else 0\nc = nickname.upper() if nickname is not None else \"-\"\nprint(a, b, c, middle if middle is not None else \"none\")"
    },
    "errors/ch2296-none-without-a-type":  {
        "title":  "CH2296: none needs a place that says which optional it is",
        "ouro":  "node main\n    x := none\n    x -\u003e Print\nend\n",
        "errorCode":  "CH2296",
        "errorLine":  2,
        "output":  "main.ouro:2:10: error CH2296: \u0027none\u0027 needs a place that says which optional it is\n   |\n 2 |     x := none\n   |          ^^^^\n   |\n reason: \u0027none\u0027 has no type of its own. It takes the optional type of the binding, port or\n         comparison it is used with, so it cannot start a binding or be printed by itself.\n   help: declare the type: Int64? index := none\n\n1 error\n",
        "cpp":  "// C++ rejects std::nullopt with no optional type: cannot deduce the type of x\n",
        "cs":  "// C# reports CS0815 for var x = null; the type cannot be inferred\n",
        "py":  "# Python has no typed none; x = None is fine and carries no type\n"
    },
    "errors/ch2313-binding-named-none":  {
    "title":  "CH2313: none is reserved and cannot name a binding",
    "ouro":  "node main\n    none := 5\n    5 -\u003e Print\nend\n",
    "errorCode":  "CH2313",
    "errorLine":  2,
    "output":  "main.ouro:2:5: error CH2313: \u0027none\u0027 is the absent value and cannot name a binding\n   |\n 2 |     none := 5\n   |     ^^^^\n   |\n reason: \u0027none\u0027 already stands for the absent optional value, so a binding with the same spelling\n         could never be read.\n   help: choose another name, for example nothing or empty\n\n1 error\n",
    "cpp":  "// C++ has no none keyword: int none = 5; compiles\n",
    "cs":  "// C# has no none keyword: var none = 5; compiles\n",
    "py":  "# Python reserves None: None = 5 is a SyntaxError\n"
},
    "errors/ch2298-optional-arithmetic":  {
        "title":  "CH2298: an optional takes no arithmetic until it is resolved",
        "ouro":  "node main\n    Int64? a := 5\n    b := a + 1\n    b -\u003e Print\nend\n",
        "errorCode":  "CH2298",
        "errorLine":  3,
        "output":  "main.ouro:3:12: error CH2298: operator \u0027+\u0027 is not defined for optional values (Int64? and Int64)\n   |\n 3 |     b := a + 1\n   |            ^\n   |\n reason: An optional takes only a comparison of one optional with none, \u0027??\u0027 and \u0027?.\u0027. Arithmetic,\n         ordering, logic, negation, comparing two optionals and reading a member with a plain \u0027.\u0027\n         are not defined for it.\n   help: resolve it first: value ?? fallback, or read a member with ?. instead of .\n\n1 error\n",
        "cpp":  "// C++ std::optional has no operator+; the payload must be read first\n",
        "cs":  "// C# lifts + over int? and gives null; here the optional must be resolved first\n",
        "py":  "# Python raises TypeError at run time for None + 1\n"
    },
    "guide/guards-multi-assign":  {
                                      "title":  "Guard keeping existing binding value when no arm matches",
                                      "ouro":  "node main\n    tierFee := 5\n    cartWeight := 18\n    tierFee -[ cartWeight \u003e 20 \u003c- 25 | cartWeight \u003e 10 \u003c- 12 ]\n    [\"Fee: \", tierFee, \"\\n\"] -\u003c Print\nend\n",
                                      "output":  "Fee: 12\n",
                                      "exit":  0,
                                      "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long tierFee = 5, cartWeight = 18;\n    if (cartWeight \u003e 20) tierFee = 25; else if (cartWeight \u003e 10) tierFee = 12;\n    std::cout \u003c\u003c \"Fee: \" \u003c\u003c tierFee \u003c\u003c \"\\n\";\n}\n",
                                      "cs":  "long tierFee = 5, cartWeight = 18;\nif (cartWeight \u003e 20) tierFee = 25; else if (cartWeight \u003e 10) tierFee = 12;\nSystem.Console.Write($\"Fee: {tierFee}\\n\");\n",
                                      "py":  "tier_fee, cart_weight = 5, 18\nif cart_weight \u003e 20: tier_fee = 25\nelif cart_weight \u003e 10: tier_fee = 12\nprint(f\"Fee: {tier_fee}\\n\", end=\"\")\n"
                                  },
    "guide/loops-while":  {
                              "title":  "While iterative arrow ~[cond]~\u003e",
                              "ouro":  "tankLitres := 12\n\nnode DrainBatch\n    tankLitres = tankLitres - 5\n    [\"Left: \", tankLitres, \"\\n\"] -\u003c Print\nend\n\nnode main\n    ~[ tankLitres \u003e 0 ]~\u003e DrainBatch\nend\n",
                              "output":  "Left: 7\nLeft: 2\nLeft: -3\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nlong long tankLitres = 12;\nvoid drainBatch() { tankLitres -= 5; std::cout \u003c\u003c \"Left: \" \u003c\u003c tankLitres \u003c\u003c \"\\n\"; }\nint main() { while (tankLitres \u003e 0) drainBatch(); }\n",
                              "cs":  "long tankLitres = 12;\nvoid DrainBatch() { tankLitres -= 5; System.Console.Write($\"Left: {tankLitres}\\n\"); }\nwhile (tankLitres \u003e 0) DrainBatch();\n",
                              "py":  "tank_litres = 12\nwhile tank_litres \u003e 0:\n    tank_litres -= 5\n    print(f\"Left: {tank_litres}\\n\", end=\"\")\n"
                          },
    "guide/loops-range":  {
                              "title":  "Half-open range loop a..b ~\u003e and empty descending range",
                              "ouro":  "node PrintInvoice In[invId]\n    [\"INV-\", invId, \"\\n\"] -\u003c Print\nend\n\nnode main\n    10..13 ~\u003e PrintInvoice\n    5..2 ~\u003e PrintInvoice\nend\n",
                              "output":  "INV-10\nINV-11\nINV-12\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nvoid printInvoice(long long invId) { std::cout \u003c\u003c \"INV-\" \u003c\u003c invId \u003c\u003c \"\\n\"; }\nint main() {\n    for (long long i = 10; i \u003c 13; ++i) printInvoice(i);\n    for (long long i = 5; i \u003c 2; ++i) printInvoice(i);\n}\n",
                              "cs":  "void PrintInvoice(long invId) =\u003e System.Console.Write($\"INV-{invId}\\n\");\nfor (long i = 10; i \u003c 13; i++) PrintInvoice(i);\nfor (long i = 5; i \u003c 2; i++) PrintInvoice(i);\n",
                              "py":  "for i in range(10, 13): print(f\"INV-{i}\\n\", end=\"\")\nfor i in range(5, 2): print(f\"INV-{i}\\n\", end=\"\")\n"
                          },
    "guide/loops-incdec":  {
                               "title":  "Increment ++ and decrement -- inside while loop",
                               "ouro":  "node main\n    countdown := 3\n    ~[ countdown \u003e 0 ]~\u003e countdown--\n    steps := 0\n    steps++\n    [\"cd=\", countdown, \" steps=\", steps, \"\\n\"] -\u003c Print\nend\n",
                               "output":  "cd=0 steps=1\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() { long long countdown = 3; while (countdown \u003e 0) countdown--; long long steps = 0; steps++; std::cout \u003c\u003c \"cd=\" \u003c\u003c countdown \u003c\u003c \" steps=\" \u003c\u003c steps \u003c\u003c \"\\n\"; }\n",
                               "cs":  "long countdown = 3; while (countdown \u003e 0) countdown--; long steps = 0; steps++;\nSystem.Console.Write($\"cd={countdown} steps={steps}\\n\");\n",
                               "py":  "countdown = 3\nwhile countdown \u003e 0: countdown -= 1\nsteps = 0\nsteps += 1\nprint(f\"cd={countdown} steps={steps}\\n\", end=\"\")\n"
                           },
    "guide/loops-nested":  {
                               "title":  "Nested loops: range calling node with while loop",
                               "ouro":  "colIdx := 1\n\nnode PrintCell In[rowVal]\n    [rowVal * colIdx, \" \"] -\u003c Print\n    colIdx++\nend\n\nnode PrintRow In[rowNum]\n    colIdx = 1\n    ~[ colIdx \u003c= 3 ]~\u003e rowNum -\u003e PrintCell\n    \"\\n\" -\u003e Print\nend\n\nnode main\n    1..4 ~\u003e PrintRow\nend\n",
                               "output":  "1 2 3 \n2 4 6 \n3 6 9 \n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() {\n    for (long long r = 1; r \u003c 4; ++r) {\n        for (long long c = 1; c \u003c= 3; ++c) std::cout \u003c\u003c (r * c) \u003c\u003c \" \";\n        std::cout \u003c\u003c \"\\n\";\n    }\n}\n",
                               "cs":  "for (long r = 1; r \u003c 4; r++) {\n    for (long c = 1; c \u003c= 3; c++) System.Console.Write($\"{r * c} \");\n    System.Console.Write(\"\\n\");\n}\n",
                               "py":  "for r in range(1, 4):\n    for c in range(1, 4):\n        print(f\"{r * c} \", end=\"\")\n    print()\n"
                           },
    "guide/structs-mut":  {
                              "title":  "Mutable struct node construction and field update",
                              "ouro":  "struct node Waypoint\n    Int64 lat\n    Int64 lon\nend\n\nnode main\n    wp := [48, 12] -\u003c Waypoint\n    wp.lat = 52\n    [\"lat=\", wp.lat, \" lon=\", wp.lon, \"\\n\"] -\u003c Print\nend\n",
                              "output":  "lat=52 lon=12\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nstruct Waypoint { long long lat; long long lon; };\nint main() { Waypoint wp{48, 12}; wp.lat = 52; std::cout \u003c\u003c \"lat=\" \u003c\u003c wp.lat \u003c\u003c \" lon=\" \u003c\u003c wp.lon \u003c\u003c \"\\n\"; }\n",
                              "cs":  "struct Waypoint { public long Lat; public long Lon; public Waypoint(long lat, long lon) { Lat = lat; Lon = lon; } }\nvar wp = new Waypoint(48, 12);\nwp.Lat = 52;\nSystem.Console.Write($\"lat={wp.Lat} lon={wp.Lon}\\n\");\n",
                              "py":  "from dataclasses import dataclass\n@dataclass\nclass Waypoint:\n    lat: int\n    lon: int\nwp = Waypoint(48, 12)\nwp.lat = 52\nprint(f\"lat={wp.lat} lon={wp.lon}\\n\", end=\"\")\n"
                          },
    "guide/structs-record":  {
                                 "title":  "Immutable record node",
                                 "ouro":  "record node PaletteColor\n    UInt8 red\n    UInt8 green\n    UInt8 blue\nend\n\nnode main\n    sky := [135, 206, 235] -\u003c PaletteColor\n    [\"RGB(\", sky.red, \",\", sky.green, \",\", sky.blue, \")\\n\"] -\u003c Print\nend\n",
                                 "output":  "RGB(135,206,235)\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nstruct PaletteColor { const uint8_t red, green, blue; };\nint main() { PaletteColor sky{135, 206, 235}; std::cout \u003c\u003c \"RGB(\" \u003c\u003c +sky.red \u003c\u003c \",\" \u003c\u003c +sky.green \u003c\u003c \",\" \u003c\u003c +sky.blue \u003c\u003c \")\\n\"; }\n",
                                 "cs":  "readonly record struct PaletteColor(byte Red, byte Green, byte Blue);\nvar sky = new PaletteColor(135, 206, 235);\nSystem.Console.Write($\"RGB({sky.Red},{sky.Green},{sky.Blue})\\n\");\n",
                                 "py":  "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass PaletteColor:\n    red: int\n    green: int\n    blue: int\nsky = PaletteColor(135, 206, 235)\nprint(f\"RGB({sky.red},{sky.green},{sky.blue})\\n\", end=\"\")\n"
                             },
    "guide/structs-copy":  {
                               "title":  "Value-copy semantics on struct assignment",
                               "ouro":  "struct node GridSpot\n    Int64 col\n    Int64 row\nend\n\nnode main\n    origin := [4, 7] -\u003c GridSpot\n    shifted := origin\n    shifted.col = 99\n    [\"orig=\", origin.col, \" copy=\", shifted.col, \"\\n\"] -\u003c Print\nend\n",
                               "output":  "orig=4 copy=99\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nstruct GridSpot { long long col; long long row; };\nint main() { GridSpot origin{4, 7}; GridSpot shifted = origin; shifted.col = 99; std::cout \u003c\u003c \"orig=\" \u003c\u003c origin.col \u003c\u003c \" copy=\" \u003c\u003c shifted.col \u003c\u003c \"\\n\"; }\n",
                               "cs":  "struct GridSpot { public long Col; public long Row; public GridSpot(long c, long r) { Col = c; Row = r; } }\nvar origin = new GridSpot(4, 7);\nvar shifted = origin;\nshifted.Col = 99;\nSystem.Console.Write($\"orig={origin.Col} copy={shifted.Col}\\n\");\n",
                               "py":  "from dataclasses import dataclass, replace\n@dataclass\nclass GridSpot:\n    col: int\n    row: int\norigin = GridSpot(4, 7)\nshifted = replace(origin, col=99)\nprint(f\"orig={origin.col} copy={shifted.col}\\n\", end=\"\")\n"
                           },
    "guide/structs-record-err":  {
                                     "title":  "Compile error mutating a record node field",
                                     "ouro":  "record node PinCode\n    Int32 digits\nend\n\nnode main\n    pin := 1234 -\u003e PinCode\n    pin.digits = 5678\nend\n",
                                     "errorCode":  "CH2241",
                                     "errorLine":  7,
                                     "output":  "main.ouro:7:5: error CH2241: cannot mutate field \u0027digits\u0027 on immutable record \u0027PinCode\u0027\n   |\n 7 |     pin.digits = 5678\n   |     ^^^\n   |\n reason: \u0027PinCode\u0027 is a record node: its fields are fixed when the record is built and can never be\n         assigned.\n   help: declare \u0027PinCode\u0027 as a struct node to allow field assignment: struct node PinCode ... end\n\n1 error\n",
                                     "cpp":  "// C++: const member cannot be assigned\n",
                                     "cs":  "// C#: readonly record struct property cannot be reassigned\n",
                                     "py":  "# Python: @dataclass(frozen=True) raises FrozenInstanceError\n"
                                 },
    "guide/collections-arrays":  {
                                     "title":  "Fixed arrays, foreach iteration, and typed empty arrays",
                                     "ouro":  "node LogSample In[mv]\n    [\"mv=\", mv, \"\\n\"] -\u003c Print\nend\n\nnode main\n    voltages := [180, 210, 195]\n    voltages ~\u003e LogSample\n    blankSlots := Int64[]\n    blankSlots -\u003e Print\nend\n",
                                     "output":  "mv=180\nmv=210\nmv=195\nEmpty array\n",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003clong long\u003e voltages{180, 210, 195};\n    for (auto mv : voltages) std::cout \u003c\u003c \"mv=\" \u003c\u003c mv \u003c\u003c \"\\n\";\n    std::vector\u003clong long\u003e blankSlots;\n    if (blankSlots.empty()) std::cout \u003c\u003c \"Empty array\\n\";\n}\n",
                                     "cs":  "long[] voltages = [180, 210, 195];\nforeach (var mv in voltages) System.Console.Write($\"mv={mv}\\n\");\nlong[] blankSlots = [];\nif (blankSlots.Length == 0) System.Console.WriteLine(\"Empty array\");\n",
                                     "py":  "for mv in [180, 210, 195]: print(f\"mv={mv}\\n\", end=\"\")\nblank_slots = []\nif not blank_slots: print(\"Empty array\")\n"
                                 },
    "guide/collections-lists":  {
                                    "title":  "Growable typed List[] with \u003c~ append",
                                    "ouro":  "seedTick := 100\n\nnode NextStamp Out[stamp]\n    seedTick = seedTick + 25\n    stamp := seedTick\nend\n\nnode main\n    stamps := Int64 List[]\n    stamps \u003c~ NextStamp\n    stamps \u003c~ NextStamp\n    stamps \u003c~ NextStamp\n    stamps -\u003e Print\nend\n",
                                    "output":  "Index 0 [125]\nIndex 1 [150]\nIndex 2 [175]\n",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nlong long seedTick = 100;\nlong long nextStamp() { seedTick += 25; return seedTick; }\nint main() {\n    std::vector\u003clong long\u003e stamps{nextStamp(), nextStamp(), nextStamp()};\n    for (size_t i = 0; i \u003c stamps.size(); ++i) std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\" \u003c\u003c stamps[i] \u003c\u003c \"]\\n\";\n}\n",
                                    "cs":  "using System.Collections.Generic;\nlong seedTick = 100;\nlong NextStamp() { seedTick += 25; return seedTick; }\nvar stamps = new List\u003clong\u003e { NextStamp(), NextStamp(), NextStamp() };\nfor (int i = 0; i \u003c stamps.Count; i++) System.Console.Write($\"Index {i} [{stamps[i]}]\\n\");\n",
                                    "py":  "seed_tick = 100\ndef next_stamp():\n    global seed_tick\n    seed_tick += 25\n    return seed_tick\nstamps = [next_stamp(), next_stamp(), next_stamp()]\nfor i, v in enumerate(stamps): print(f\"Index {i} [{v}]\\n\", end=\"\")\n"
                                },
    "guide/collections-zip-scatter":  {
                                          "title":  "Scatter \u003e~ and zip ~\u003c across parallel lists",
                                          "ouro":  "pairIdx := 0\n\nnode NextCoord Out[xVal, yVal]\n    pairIdx++\n    xVal := pairIdx * 10\n    yVal := pairIdx * 10 + 5\nend\n\nnode ShowPair In[xVal, yVal]\n    [\"(\", xVal, \",\", yVal, \")\\n\"] -\u003c Print\nend\n\nnode main\n    xs := Int64 List[]\n    ys := Int64 List[]\n    NextCoord \u003e~ [xs, ys]\n    NextCoord \u003e~ [xs, ys]\n    [xs, ys] ~\u003c ShowPair\nend\n",
                                          "output":  "(10,15)\n(20,25)\n",
                                          "exit":  0,
                                          "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003clong long\u003e xs{10, 20}, ys{15, 25};\n    for (size_t i = 0; i \u003c xs.size(); ++i) std::cout \u003c\u003c \"(\" \u003c\u003c xs[i] \u003c\u003c \",\" \u003c\u003c ys[i] \u003c\u003c \")\\n\";\n}\n",
                                          "cs":  "using System.Collections.Generic;\nvar xs = new List\u003clong\u003e { 10, 20 };\nvar ys = new List\u003clong\u003e { 15, 25 };\nfor (int i = 0; i \u003c xs.Count; i++) System.Console.Write($\"({xs[i]},{ys[i]})\\n\");\n",
                                          "py":  "xs, ys = [10, 20], [15, 25]\nfor x, y in zip(xs, ys): print(f\"({x},{y})\\n\", end=\"\")\n"
                                      },
    "guide/collections-copy-err":  {
                                       "title":  "Compile error mismatching target type in \u003c~ refill",
                                       "ouro":  "node EmitTag Out[tag]\n    tag := \"OK\"\nend\n\nnode main\n    nums := [1, 2]\n    nums \u003c~ EmitTag\nend\n",
                                       "errorCode":  "CH2213",
                                       "errorLine":  7,
                                       "output":  "main.ouro:7:5: error CH2213: cannot store a string value in an element of \u0027nums\u0027 (Int64)\n   |\n 7 |     nums \u003c~ EmitTag\n   |     ^^^^ string\n   |\n reason: Every element of \u0027nums\u0027 must be Int64, but this one is string.\n   help: make every element Int64, or declare the elements as string\n\n1 error\n",
                                       "cpp":  "// C++: std::vector\u003clong long\u003e rejects std::string\n",
                                       "cs":  "// C#: long[] rejects string\n",
                                       "py":  "# Python: mypy List[int] rejects str\n"
                                   },
    "guide/comments-line":  {
                                "title":  "Single-line // comments across declarations and wires",
                                "ouro":  "// Top-level tax percent\nvatPct =: 8\n\nnode main // entry point\n    price := 200 // before tax\n    tax := price * vatPct / 100\n    [\"Tax=\", tax, \"\\n\"] -\u003c Print // inline note\nend\n",
                                "output":  "Tax=16\n",
                                "exit":  0,
                                "cpp":  "// Top-level tax percent\n#include \u003ciostream\u003e\nconst long long vatPct = 8;\nint main() {\n    long long price = 200; // before tax\n    long long tax = price * vatPct / 100;\n    std::cout \u003c\u003c \"Tax=\" \u003c\u003c tax \u003c\u003c \"\\n\"; // inline note\n}\n",
                                "cs":  "const long vatPct = 8;\nlong price = 200; // before tax\nlong tax = price * vatPct / 100;\nSystem.Console.Write($\"Tax={tax}\\n\"); // inline note\n",
                                "py":  "# Top-level tax percent\nVAT_PCT = 8\nprice = 200  # before tax\ntax = price * VAT_PCT // 100\nprint(f\"Tax={tax}\\n\", end=\"\")  # inline note\n"
                            },
    "guide/comments-guards":  {
                                  "title":  "Line comments inside struct and guard lines",
                                  "ouro":  "record node CargoBox // immutable spec\n    Int64 grams // weight in grams\nend\n\nnode main\n    parcel := 1500 -\u003e CargoBox\n    // Pick rate based on parcel weight\n    postage := 0\n    postage -[ parcel.grams \u003e 1000 \u003c- 14 | true \u003c- 7 ]\n    [\"Postage: $\", postage, \"\\n\"] -\u003c Print\nend\n",
                                  "output":  "Postage: $14\n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nstruct CargoBox { const long long grams; };\nint main() { CargoBox parcel{1500}; long long postage = (parcel.grams \u003e 1000) ? 14 : 7; std::cout \u003c\u003c \"Postage: $\" \u003c\u003c postage \u003c\u003c \"\\n\"; }\n",
                                  "cs":  "readonly record struct CargoBox(long Grams);\nvar parcel = new CargoBox(1500);\nlong postage = parcel.Grams \u003e 1000 ? 14 : 7;\nSystem.Console.Write($\"Postage: ${postage}\\n\");\n",
                                  "py":  "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass CargoBox:\n    grams: int\nparcel = CargoBox(1500)\npostage = 14 if parcel.grams \u003e 1000 else 7\nprint(f\"Postage: ${postage}\\n\", end=\"\")\n"
                              },
    "stdlib/print-scalars":  {
                                 "title":  "Print scalar, fork-in, and multi-out node without auto-newlines",
                                 "ouro":  "node PairOut Out[leftVal, rightVal]\n    leftVal := \"L\"\n    rightVal := 42\nend\n\nnode main\n    \"A\" -\u003e Print\n    \"-\" -\u003e Print\n    [10, \":\", true, \"\\n\"] -\u003c Print\n    PairOut -\u003c Print\n    \"\\n\" -\u003e Print\nend\n",
                                 "output":  "A-10:true\nL42\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c \"A-\" \u003c\u003c 10 \u003c\u003c \":true\\nL\" \u003c\u003c 42 \u003c\u003c \"\\n\"; }\n",
                                 "cs":  "System.Console.Write(\"A-10:true\\nL42\\n\");\n",
                                 "py":  "print(\"A-10:true\\nL42\\n\", end=\"\")\n"
                             },
    "stdlib/print-aggregates":  {
                                    "title":  "Print formatting for arrays, empty lists, and structs",
                                    "ouro":  "struct node MiniPair\n    Int64 keyId\n    string tag\nend\n\nnode main\n    nums := [7, 9]\n    nums -\u003e Print\n    emptyOnes := string List[]\n    emptyOnes -\u003e Print\n    rec := [3, \"Z\"] -\u003c MiniPair\n    rec -\u003e Print\n    \"\\n\" -\u003e Print\nend\n",
                                    "output":  "Index 0 [7]\nIndex 1 [9]\nEmpty list\n3Z\n",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c \"Index 0 [7]\\nIndex 1 [9]\\nEmpty list\\n3Z\\n\"; }\n",
                                    "cs":  "System.Console.Write(\"Index 0 [7]\\nIndex 1 [9]\\nEmpty list\\n3Z\\n\");\n",
                                    "py":  "print(\"Index 0 [7]\\nIndex 1 [9]\\nEmpty list\\n3Z\\n\", end=\"\")\n"
                                },
    "stdlib/exit-direct":  {
                               "title":  "Standalone Exit terminates immediately with code 1",
                               "ouro":  "node main\n    \"Starting abort\\n\" -\u003e Print\n    Exit\n    \"Unreachable\\n\" -\u003e Print\nend\n",
                               "output":  "Starting abort\n",
                               "exit":  1,
                               "cpp":  "#include \u003ccstdlib\u003e\n#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c \"Starting abort\\n\"; std::exit(1); std::cout \u003c\u003c \"Unreachable\\n\"; }\n",
                               "cs":  "System.Console.Write(\"Starting abort\\n\");\nSystem.Environment.Exit(1);\nSystem.Console.Write(\"Unreachable\\n\");\n",
                               "py":  "import sys\nprint(\"Starting abort\\n\", end=\"\")\nsys.exit(1)\nprint(\"Unreachable\\n\", end=\"\")\n"
                           },
    "stdlib/exit-guard":  {
                              "title":  "Conditional Exit inside a guard arm",
                              "ouro":  "node main\n    reserveTank := 0\n    -[ reserveTank == 0 -\u003e Exit ]-\n    \"Engines firing\\n\" -\u003e Print\nend\n",
                              "output":  "",
                              "exit":  1,
                              "cpp":  "#include \u003ccstdlib\u003e\n#include \u003ciostream\u003e\nint main() { long long reserveTank = 0; if (reserveTank == 0) std::exit(1); std::cout \u003c\u003c \"Engines firing\\n\"; }\n",
                              "cs":  "long reserveTank = 0;\nif (reserveTank == 0) System.Environment.Exit(1);\nSystem.Console.Write(\"Engines firing\\n\");\n",
                              "py":  "import sys\nreserve_tank = 0\nif reserve_tank == 0: sys.exit(1)\nprint(\"Engines firing\\n\", end=\"\")\n"
                          },
    "stdlib/exit-code":  {
                             "title":  "Exit with a chosen status",
                             "ouro":  "node main\n    errors := 3\n    \"scan finished\\n\" -\u003e Print\n    errors + 2 -\u003e Exit\nend\n",
                             "output":  "scan finished\n",
                             "exit":  5,
                             "cpp":  "#include \u003ccstdlib\u003e\n#include \u003ciostream\u003e\nint main() { long long errors = 3; std::cout \u003c\u003c \"scan finished\\n\"; std::exit(static_cast\u003cint\u003e(errors + 2)); }\n",
                             "cs":  "long errors = 3;\nSystem.Console.Write(\"scan finished\\n\");\nSystem.Environment.Exit((int)(errors + 2));\n",
                             "py":  "import sys\nerrors = 3\nprint(\"scan finished\\n\", end=\"\")\nsys.exit(errors + 2)\n"
                         },
    "stdlib/print-error":  {
                               "title":  "Write a warning to standard error",
                               "ouro":  "node main\n    \"report ready\\n\" -\u003e Print\n    [\"warning: \", 2, \" files skipped\\n\"] -\u003c PrintError\nend\n",
                               "output":  "report ready\n",
                               "exit":  0,
                               "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c \"report ready\\n\"; std::cerr \u003c\u003c \"warning: \" \u003c\u003c 2 \u003c\u003c \" files skipped\\n\"; }\n",
                               "cs":  "System.Console.Write(\"report ready\\n\");\nSystem.Console.Error.Write(\"warning: \" + 2 + \" files skipped\\n\");\n",
                               "py":  "import sys\nprint(\"report ready\\n\", end=\"\")\nprint(\"warning: \", 2, \" files skipped\\n\", sep=\"\", end=\"\", file=sys.stderr)\n"
                           },
    "cookbook/pallet-manifest":  {
                                     "title":  "Warehouse pallet audit with struct, range loop, and guard",
                                     "ouro":  "struct node PalletSlot\n    Int64 crateCount\n    Int64 weightKg\nend\n\ntotalMass := 0\nheavyCount := 0\n\nnode BumpHeavy\n    heavyCount++\nend\n\nnode AuditSlot In[slotIdx]\n    box := [slotIdx + 2, (slotIdx + 1) * 180] -\u003c PalletSlot\n    totalMass = totalMass + box.weightKg\n    -[ box.weightKg \u003e 400 -\u003e BumpHeavy ]-\nend\n\nnode main\n    0..4 ~\u003e AuditSlot\n    [\"Mass=\", totalMass, \"kg heavy=\", heavyCount, \"\\n\"] -\u003c Print\nend\n",
                                     "output":  "Mass=1800kg heavy=2\n",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\nstruct PalletSlot { long long crateCount, weightKg; };\nint main() {\n    long long totalMass = 0, heavyCount = 0;\n    for (long long i = 0; i \u003c 4; ++i) {\n        PalletSlot box{i + 2, (i + 1) * 180};\n        totalMass += box.weightKg;\n        if (box.weightKg \u003e 400) heavyCount++;\n    }\n    std::cout \u003c\u003c \"Mass=\" \u003c\u003c totalMass \u003c\u003c \"kg heavy=\" \u003c\u003c heavyCount \u003c\u003c \"\\n\";\n}\n",
                                     "cs":  "struct PalletSlot { public long CrateCount, WeightKg; public PalletSlot(long c, long w) { CrateCount = c; WeightKg = w; } }\nlong totalMass = 0, heavyCount = 0;\nfor (long i = 0; i \u003c 4; i++) {\n    var box = new PalletSlot(i + 2, (i + 1) * 180);\n    totalMass += box.WeightKg;\n    if (box.WeightKg \u003e 400) heavyCount++;\n}\nSystem.Console.Write($\"Mass={totalMass}kg heavy={heavyCount}\\n\");\n",
                                     "py":  "total_mass = heavy_count = 0\nfor i in range(4):\n    w = (i + 1) * 180\n    total_mass += w\n    if w \u003e 400: heavy_count += 1\nprint(f\"Mass={total_mass}kg heavy={heavy_count}\\n\", end=\"\")\n"
                                 },
    "cookbook/telemetry-unpack":  {
                                      "title":  "16-bit telemetry packet decoder returning a record node",
                                      "ouro":  "record node TelemetryFrame\n    UInt8 deviceId\n    UInt8 batteryPct\n    bool alertFlag\nend\n\nnode DecodePacket In[rawWord] Out[frame]\n    UInt8 dId := (rawWord \u003e\u003e 12) \u0026 15\n    UInt8 bat := (rawWord \u003e\u003e 4) \u0026 255\n    bool flg := (rawWord \u0026 1) == 1\n    frame := [dId, bat, flg] -\u003c TelemetryFrame\nend\n\nnode main\n    rawPacket := (9 \u003c\u003c 12) | (87 \u003c\u003c 4) | 1\n    decoded := rawPacket -\u003e DecodePacket\n    [\"dev=\", decoded.deviceId, \" bat=\", decoded.batteryPct, \"% alert=\", decoded.alertFlag, \"\\n\"] -\u003c Print\nend\n",
                                      "output":  "dev=9 bat=87% alert=true\n",
                                      "exit":  0,
                                      "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nstruct TelemetryFrame { const uint8_t deviceId, batteryPct; const bool alertFlag; };\nTelemetryFrame decodePacket(long long rawWord) { return {uint8_t((rawWord \u003e\u003e 12) \u0026 15), uint8_t((rawWord \u003e\u003e 4) \u0026 255), (rawWord \u0026 1) == 1}; }\nint main() {\n    auto decoded = decodePacket((9 \u003c\u003c 12) | (87 \u003c\u003c 4) | 1);\n    std::cout \u003c\u003c \"dev=\" \u003c\u003c +decoded.deviceId \u003c\u003c \" bat=\" \u003c\u003c +decoded.batteryPct \u003c\u003c \"% alert=\" \u003c\u003c (decoded.alertFlag ? \"true\" : \"false\") \u003c\u003c \"\\n\";\n}\n",
                                      "cs":  "readonly record struct TelemetryFrame(byte DeviceId, byte BatteryPct, bool AlertFlag);\nTelemetryFrame DecodePacket(long rawWord) =\u003e new((byte)((rawWord \u003e\u003e 12) \u0026 15), (byte)((rawWord \u003e\u003e 4) \u0026 255), (rawWord \u0026 1) == 1);\nvar decoded = DecodePacket((9 \u003c\u003c 12) | (87 \u003c\u003c 4) | 1);\nSystem.Console.Write($\"dev={decoded.DeviceId} bat={decoded.BatteryPct}% alert={(decoded.AlertFlag ? \"true\" : \"false\")}\\n\");\n",
                                      "py":  "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass TelemetryFrame:\n    device_id: int; battery_pct: int; alert_flag: bool\ndef decode_packet(raw_word):\n    return TelemetryFrame((raw_word \u003e\u003e 12) \u0026 15, (raw_word \u003e\u003e 4) \u0026 255, (raw_word \u0026 1) == 1)\ndecoded = decode_packet((9 \u003c\u003c 12) | (87 \u003c\u003c 4) | 1)\nprint(f\"dev={decoded.device_id} bat={decoded.battery_pct}% alert={\u0027true\u0027 if decoded.alert_flag else \u0027false\u0027}\\n\", end=\"\")\n"
                                  },
    "cookbook/coin-dispense":  {
                                   "title":  "Greedy vending change dispenser with while loops",
                                   "ouro":  "dueCents := 67\nquarters := 0\ndimes := 0\nnickels := 0\n\nnode TakeQuarter\n    dueCents = dueCents - 25\n    quarters++\nend\n\nnode TakeDime\n    dueCents = dueCents - 10\n    dimes++\nend\n\nnode TakeNickel\n    dueCents = dueCents - 5\n    nickels++\nend\n\nnode main\n    ~[ dueCents \u003e= 25 ]~\u003e TakeQuarter\n    ~[ dueCents \u003e= 10 ]~\u003e TakeDime\n    ~[ dueCents \u003e= 5 ]~\u003e TakeNickel\n    [\"25c=\", quarters, \" 10c=\", dimes, \" 5c=\", nickels, \" 1c=\", dueCents, \"\\n\"] -\u003c Print\nend\n",
                                   "output":  "25c=2 10c=1 5c=1 1c=2\n",
                                   "exit":  0,
                                   "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long due = 67, q = 0, d = 0, n = 0;\n    while (due \u003e= 25) { due -= 25; q++; }\n    while (due \u003e= 10) { due -= 10; d++; }\n    while (due \u003e= 5) { due -= 5; n++; }\n    std::cout \u003c\u003c \"25c=\" \u003c\u003c q \u003c\u003c \" 10c=\" \u003c\u003c d \u003c\u003c \" 5c=\" \u003c\u003c n \u003c\u003c \" 1c=\" \u003c\u003c due \u003c\u003c \"\\n\";\n}\n",
                                   "cs":  "long due = 67, q = 0, d = 0, n = 0;\nwhile (due \u003e= 25) { due -= 25; q++; }\nwhile (due \u003e= 10) { due -= 10; d++; }\nwhile (due \u003e= 5) { due -= 5; n++; }\nSystem.Console.Write($\"25c={q} 10c={d} 5c={n} 1c={due}\\n\");\n",
                                   "py":  "due, q, d, n = 67, 0, 0, 0\nwhile due \u003e= 25: due -= 25; q += 1\nwhile due \u003e= 10: due -= 10; d += 1\nwhile due \u003e= 5: due -= 5; n += 1\nprint(f\"25c={q} 10c={d} 5c={n} 1c={due}\\n\", end=\"\")\n"
                               },
    "cookbook/gradebook-module":  {
                                      "title":  "Gradebook combining .nod module, arrays, and zip ~\u003c",
                                      "ouro":  "Import \"curve.nod\"\nnode ShowStudent In[studentName, curved]\n    [studentName, \": \", curved, \"\\n\"] -\u003c Print\nend\n\nnode main\n    names := [\"Maya\", \"Owen\", \"Nora\"]\n    c1 := 82 -\u003e ApplyCurve\n    c2 := 91 -\u003e ApplyCurve\n    c3 := 98 -\u003e ApplyCurve\n    curvedScores := [c1, c2, c3]\n    [names, curvedScores] ~\u003c ShowStudent\nend\n",
                                      "nod":  {
                                                  "curve.nod":  "node ApplyCurve In[rawScore] Out[curved]\n    boosted := rawScore + 5\n    curved := 0\n    curved -[ boosted \u003e 100 \u003c- 100 | true \u003c- boosted ]\nend\n"
                                              },
                                      "output":  "Maya: 87\nOwen: 96\nNora: 100\n",
                                      "exit":  0,
                                      "cpp":  "#include \u003calgorithm\u003e\n#include \u003ciostream\u003e\n#include \u003cstring\u003e\n#include \u003cvector\u003e\nlong long applyCurve(long long raw) { return std::min(100LL, raw + 5); }\nint main() {\n    std::vector\u003cstd::string\u003e names{\"Maya\", \"Owen\", \"Nora\"};\n    std::vector\u003clong long\u003e scores{applyCurve(82), applyCurve(91), applyCurve(98)};\n    for (size_t i = 0; i \u003c names.size(); ++i) std::cout \u003c\u003c names[i] \u003c\u003c \": \" \u003c\u003c scores[i] \u003c\u003c \"\\n\";\n}\n",
                                      "cs":  "long ApplyCurve(long raw) =\u003e System.Math.Min(100, raw + 5);\nstring[] names = [\"Maya\", \"Owen\", \"Nora\"];\nlong[] scores = [ApplyCurve(82), ApplyCurve(91), ApplyCurve(98)];\nfor (int i = 0; i \u003c names.Length; i++) System.Console.Write($\"{names[i]}: {scores[i]}\\n\");\n",
                                      "py":  "def apply_curve(raw): return min(100, raw + 5)\nnames = [\"Maya\", \"Owen\", \"Nora\"]\nscores = [apply_curve(82), apply_curve(91), apply_curve(98)]\nfor n, s in zip(names, scores): print(f\"{n}: {s}\\n\", end=\"\")\n"
                                  },
    "cookbook/rle-compressor":  {
                                    "title":  "Run-length signal counter over sensor array",
                                    "ouro":  "prevCode := -1\nnextCode := 0\nrunLen := 0\n\nnode FlushRun\n    [runLen, \"x\", prevCode, \" \"] -\u003c Print\nend\n\nnode BumpRun\n    runLen++\nend\n\nnode ResetRun\n    prevCode = nextCode\n    runLen = 1\nend\n\nnode PushCode In[code]\n    nextCode = code\n    -[ prevCode != -1 and prevCode != code -\u003e FlushRun ]-\n    -[ prevCode == code -\u003e BumpRun | ResetRun ]-\nend\n\nnode main\n    signal := [1, 1, 1, 4, 4, 9]\n    signal ~\u003e PushCode\n    -[ runLen \u003e 0 -\u003e FlushRun ]-\n    \"\\n\" -\u003e Print\nend\n",
                                    "output":  "3x1 2x4 1x9 \n",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    long long prev = -1, run = 0;\n    for (long long c : std::vector\u003clong long\u003e{1, 1, 1, 4, 4, 9}) {\n        if (prev != -1 \u0026\u0026 prev != c) std::cout \u003c\u003c run \u003c\u003c \"x\" \u003c\u003c prev \u003c\u003c \" \";\n        if (prev == c) run++; else { prev = c; run = 1; }\n    }\n    if (run \u003e 0) std::cout \u003c\u003c run \u003c\u003c \"x\" \u003c\u003c prev \u003c\u003c \" \";\n    std::cout \u003c\u003c \"\\n\";\n}\n",
                                    "cs":  "long prev = -1, run = 0;\nforeach (var c in new long[] { 1, 1, 1, 4, 4, 9 }) {\n    if (prev != -1 \u0026\u0026 prev != c) System.Console.Write($\"{run}x{prev} \");\n    if (prev == c) run++; else { prev = c; run = 1; }\n}\nif (run \u003e 0) System.Console.Write($\"{run}x{prev} \");\nSystem.Console.Write(\"\\n\");\n",
                                    "py":  "prev, run = -1, 0\nfor c in [1, 1, 1, 4, 4, 9]:\n    if prev != -1 and prev != c: print(f\"{run}x{prev} \", end=\"\")\n    if prev == c: run += 1\n    else: prev, run = c, 1\nif run \u003e 0: print(f\"{run}x{prev} \", end=\"\")\nprint()\n"
                                },
    "cookbook/payroll-brackets":  {
                                      "title":  "Progressive tax bracket estimator with Float64",
                                      "ouro":  "node EstimateTax In[income] Out[taxDue]\n    Float64 fInc := income * 1.0\n    Float64 computed := 0.0\n    computed -[ fInc \u003c= 20000.0 \u003c- fInc * 0.10 | fInc \u003c= 50000.0 \u003c- 2000.0 + (fInc - 20000.0) * 0.20 | true \u003c- 8000.0 + (fInc - 50000.0) * 0.30 ]\n    taxDue := computed\nend\n\nnode main\n    taxA := 15000 -\u003e EstimateTax\n    taxB := 35000 -\u003e EstimateTax\n    taxC := 60000 -\u003e EstimateTax\n    [\"15k-\u003e\", taxA, \" 35k-\u003e\", taxB, \" 60k-\u003e\", taxC, \"\\n\"] -\u003c Print\nend\n",
                                      "output":  "15k-\u003e1500 35k-\u003e5000 60k-\u003e11000\n",
                                      "exit":  0,
                                      "cpp":  "#include \u003ciostream\u003e\ndouble estimateTax(long long inc) {\n    double f = double(inc);\n    if (f \u003c= 20000.0) return f * 0.10;\n    if (f \u003c= 50000.0) return 2000.0 + (f - 20000.0) * 0.20;\n    return 8000.0 + (f - 50000.0) * 0.30;\n}\nint main() { std::cout \u003c\u003c \"15k-\u003e\" \u003c\u003c estimateTax(15000) \u003c\u003c \" 35k-\u003e\" \u003c\u003c estimateTax(35000) \u003c\u003c \" 60k-\u003e\" \u003c\u003c estimateTax(60000) \u003c\u003c \"\\n\"; }\n",
                                      "cs":  "double EstimateTax(long inc) {\n    double f = inc;\n    return f \u003c= 20000.0 ? f * 0.10 : f \u003c= 50000.0 ? 2000.0 + (f - 20000.0) * 0.20 : 8000.0 + (f - 50000.0) * 0.30;\n}\nSystem.Console.Write($\"15k-\u003e{EstimateTax(15000)} 35k-\u003e{EstimateTax(35000)} 60k-\u003e{EstimateTax(60000)}\\n\");\n",
                                      "py":  "def estimate_tax(inc):\n    f = float(inc)\n    if f \u003c= 20000.0: return f * 0.10\n    if f \u003c= 50000.0: return 2000.0 + (f - 20000.0) * 0.20\n    return 8000.0 + (f - 50000.0) * 0.30\nprint(f\"15k-\u003e{estimate_tax(15000):g} 35k-\u003e{estimate_tax(35000):g} 60k-\u003e{estimate_tax(60000):g}\\n\", end=\"\")\n"
                                  },
    "cookbook/word-frequency":  {
    "title":  "Word frequency with Split, a map and a sorted key list",
    "ouro":  "node main\n    text := \"the quick brown fox jumps over the lazy dog the end\"\n    words := \" \" -\u003e text.Split\n    counts := string Int64 Map[]\n    ~[ w : words ]~\u003e\n        n := w -\u003e counts.TryGet\n        counts[w] = (n ?? 0) + 1\n    end\n    names := counts.Keys\n    names.Sort\n    ~[ name : names ]~\u003e [name, \" \", counts[name], \"\\n\"] -\u003c Print\nend\n",
    "output":  "brown 1\ndog 1\nend 1\nfox 1\njumps 1\nlazy 1\nover 1\nquick 1\nthe 3\n",
    "exit":  0,
    "cpp":  "#include \u003ciostream\u003e\n#include \u003cmap\u003e\n#include \u003csstream\u003e\n#include \u003cstring\u003e\nint main() {\n    std::string text = \"the quick brown fox jumps over the lazy dog the end\";\n    std::map\u003cstd::string, long long\u003e counts;\n    std::istringstream words(text);\n    std::string w;\n    while (words \u003e\u003e w) counts[w] += 1;\n    for (auto\u0026 [name, n] : counts) std::cout \u003c\u003c name \u003c\u003c \" \" \u003c\u003c n \u003c\u003c \"\\n\";\n}",
    "cs":  "var counts = new SortedDictionary\u003cstring, long\u003e(StringComparer.Ordinal);\nforeach (var w in \"the quick brown fox jumps over the lazy dog the end\".Split(\u0027 \u0027))\n    counts[w] = (counts.TryGetValue(w, out var n) ? n : 0) + 1;\nforeach (var (name, times) in counts) Console.WriteLine($\"{name} {times}\");",
    "py":  "counts = {}\nfor w in \"the quick brown fox jumps over the lazy dog the end\".split(\" \"):\n    counts[w] = counts.get(w, 0) + 1\nfor name in sorted(counts):\n    print(name, counts[name])"
},
    "cookbook/age-check":  {
    "title":  "Check inputs with TryParse and Result, then exit with the failure count",
    "ouro":  "node ParseAge In[string text] Out[Int64 Result r]\n    message := [text, \" is not a number\"] -\u003c Text\n    r := message -\u003e Err\n    ok := false\n    age := 0\n    text -\u003e Int64.TryParse \u003e- [ok, age]\n    -[ ok == false -\u003e return ]-\n    r = \"age is negative\" -\u003e Err\n    -[ age \u003c 0 -\u003e return ]-\n    r = age -\u003e Ok\nend\n\nnode main\n    inputs := string List[\"42\", \"x7\", \"-3\", \"18\"]\n    failures := 0\n    total := 0\n    ~[ text : inputs ]~\u003e\n        r := text -\u003e ParseAge\n        value := 0 -\u003e r.ValueOr\n        total = total + value\n        shown := \"ok\"\n        shown -[ r.IsOk == false \u003c- r.Error ]\n        failures -[ r.IsOk == false \u003c- failures + 1 ]\n        [text, \": \", shown, \"\\n\"] -\u003c Print\n    end\n    [\"total \", total, \"\\n\"] -\u003c Print\n    failures -\u003e Exit\nend\n",
    "output":  "42: ok\nx7: x7 is not a number\n-3: age is negative\n18: ok\ntotal 60\n",
    "exit":  2,
    "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\n#include \u003cvector\u003e\nstruct Result { bool ok; long long value; std::string error; };\nResult parseAge(const std::string\u0026 text) {\n    try {\n        size_t used = 0;\n        long long age = std::stoll(text, \u0026used);\n        if (used != text.size()) return {false, 0, text + \" is not a number\"};\n        if (age \u003c 0) return {false, 0, \"age is negative\"};\n        return {true, age, \"\"};\n    } catch (...) {\n        return {false, 0, text + \" is not a number\"};\n    }\n}\nint main() {\n    std::vector\u003cstd::string\u003e inputs{\"42\", \"x7\", \"-3\", \"18\"};\n    long long failures = 0, total = 0;\n    for (auto\u0026 text : inputs) {\n        auto r = parseAge(text);\n        if (r.ok) total += r.value; else failures++;\n        std::cout \u003c\u003c text \u003c\u003c \": \" \u003c\u003c (r.ok ? \"ok\" : r.error) \u003c\u003c \"\\n\";\n    }\n    std::cout \u003c\u003c \"total \" \u003c\u003c total \u003c\u003c \"\\n\";\n    return (int)failures;\n}",
    "cs":  "(bool Ok, long Value, string Error) ParseAge(string text)\n{\n    if (!long.TryParse(text, out var age)) return (false, 0, text + \" is not a number\");\n    if (age \u003c 0) return (false, 0, \"age is negative\");\n    return (true, age, \"\");\n}\nlong failures = 0, total = 0;\nforeach (var text in new[] { \"42\", \"x7\", \"-3\", \"18\" })\n{\n    var r = ParseAge(text);\n    if (r.Ok) total += r.Value; else failures++;\n    Console.WriteLine($\"{text}: {(r.Ok ? \"ok\" : r.Error)}\");\n}\nConsole.WriteLine($\"total {total}\");\nreturn (int)failures;",
    "py":  "import sys\n\ndef parse_age(text):\n    try:\n        age = int(text)\n    except ValueError:\n        return None, text + \" is not a number\"\n    if age \u003c 0:\n        return None, \"age is negative\"\n    return age, None\n\nfailures = total = 0\nfor text in [\"42\", \"x7\", \"-3\", \"18\"]:\n    age, error = parse_age(text)\n    if error is None:\n        total += age\n    else:\n        failures += 1\n    print(f\"{text}: {\u0027ok\u0027 if error is None else error}\")\nprint(f\"total {total}\")\nsys.exit(failures)"
},
    "cookbook/seat-grid":  {
    "title":  "Find the first free seat in each row of a grid, leaving the node early",
    "ouro":  "node FirstFree In[Int64 List row] Out[Int64 seat]\n    seat := -1\n    ~[i := 0]~[i \u003c row.Count]~[i++]~\u003e\n        seat -[ row[i] == 0 \u003c- i ]\n        -[ row[i] == 0 -\u003e return ]-\n    end\nend\n\nnode main\n    rows := Int64 List[List[1, 1, 0], List[1, 1, 1], List[0, 1, 1]]\n    ~[ r, row : rows ]~\u003e\n        seat := row -\u003e FirstFree\n        [r, \" \", seat, \"\\n\"] -\u003c Print\n    end\nend\n",
    "output":  "0 2\n1 -1\n2 0\n",
    "exit":  0,
    "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nlong long firstFree(const std::vector\u003clong long\u003e\u0026 row) {\n    for (size_t i = 0; i \u003c row.size(); i++)\n        if (row[i] == 0) return (long long)i;\n    return -1;\n}\nint main() {\n    std::vector\u003cstd::vector\u003clong long\u003e\u003e rows{{1, 1, 0}, {1, 1, 1}, {0, 1, 1}};\n    for (size_t r = 0; r \u003c rows.size(); r++)\n        std::cout \u003c\u003c r \u003c\u003c \" \" \u003c\u003c firstFree(rows[r]) \u003c\u003c \"\\n\";\n}",
    "cs":  "long FirstFree(List\u003clong\u003e row)\n{\n    for (int i = 0; i \u003c row.Count; i++)\n        if (row[i] == 0) return i;\n    return -1;\n}\nvar rows = new List\u003cList\u003clong\u003e\u003e { new() { 1, 1, 0 }, new() { 1, 1, 1 }, new() { 0, 1, 1 } };\nfor (int r = 0; r \u003c rows.Count; r++)\n    Console.WriteLine($\"{r} {FirstFree(rows[r])}\");",
    "py":  "def first_free(row):\n    for i, seat in enumerate(row):\n        if seat == 0:\n            return i\n    return -1\n\nrows = [[1, 1, 0], [1, 1, 1], [0, 1, 1]]\nfor r, row in enumerate(rows):\n    print(r, first_free(row))"
},
    "guide/try-typed-result":  {
    "title":  "Typed try that yields a Result",
    "ouro":  "node main\n    text := \"42\"\n    r := try Int64\n        n := text -\u003e Int64.Parse\n        -[ n \u003c 0 -\u003e Raise ]-\n        n -\u003e Ok\n    catch msg\n        msg -\u003e Err\n    finally\n        \"audited\\n\" -\u003e Print\n    end\n    v := 0 -\u003e r.ValueOr\n    [v, \"\\n\"] -\u003c Print\nend\n",
    "output":  "audited\n42\n",
    "exit":  0,
    "cpp":  "long long n = 42; std::cout \u003c\u003c \"audited\\n\" \u003c\u003c n \u003c\u003c \"\\n\";",
    "cs":  "long n = 42; Console.WriteLine(\"audited\"); Console.WriteLine(n);",
    "py":  "n = 42\nprint(\"audited\")\nprint(n)"
},
    "guide/try-bare-catch":  {
    "title":  "Bare try with catch, finally and Exit",
    "ouro":  "node main\n    try\n        \"boom\" -\u003e Raise\n        \"never\" -\u003e Print\n    catch msg\n        [msg, \"\\n\"] -\u003c PrintError\n        1 -\u003e Exit\n    finally\n        \"done\\n\" -\u003e Print\n    end\nend\n",
    "output":  "done\n",
    "exit":  1,
    "cpp":  "std::cerr \u003c\u003c \"boom\\n\"; std::cout \u003c\u003c \"done\\n\"; return 1;",
    "cs":  "Console.Error.WriteLine(\"boom\"); Console.WriteLine(\"done\"); return 1;",
    "py":  "import sys\nprint(\"boom\", file=sys.stderr)\nprint(\"done\")\nsys.exit(1)"
},
    "errors/ch2325-bare-try-as-value":  {
    "title":  "CH2325 bare try as a value",
    "ouro":  "node main\n    r := try\n        1 -\u003e Print\n    end\nend\n",
    "errorCode":  "CH2325",
    "errorLine":  2,
    "output":  "main.ouro:2:10: error CH2325: a bare try is a statement, not a value\n   |\n 2 |     r := try\n   |          ^^^\n   |\n reason: A typed try is a T Result value (r := try T ... end). A bare try is a statement. Ok and Err\n         as yields belong only inside a typed try or its catch.\n   help: give a type for a Result try: r := try Int64\n             1 -\u003e Ok\n         end\n\n1 error\n",
    "cpp":  "// compile error: a bare try is a statement",
    "cs":  "// compile error: a bare try is a statement",
    "py":  "# compile error: a bare try is a statement"
},
    "errors/ch2326-missing-yield":  {
    "title":  "CH2326 typed try without a yield",
    "ouro":  "node main\n    r := try Int64\n        n := 1\n    end\n    v := 0 -\u003e r.ValueOr\n    v -\u003e Print\nend\n",
    "errorCode":  "CH2326",
    "errorLine":  2,
    "output":  "main.ouro:2:10: error CH2326: this try path must yield a Result with \u0027-\u003e Ok\u0027 or \u0027-\u003e Err\u0027\n   |\n 2 |     r := try Int64\n   |          ^^^\n   |\n reason: A typed try expression is a T Result, so every normal leave of the try body or of a catch\n         that does not rethrow must yield with v -\u003e Ok or msg -\u003e Err.\n   help: end the section with a yield: n -\u003e Ok\n\n1 error\n",
    "cpp":  "// compile error: typed try needs a yield",
    "cs":  "// compile error: typed try needs a yield",
    "py":  "# compile error: typed try needs a yield"
},
    "errors/ch3015-uncaught-raise":  {
    "title":  "CH3015 uncaught Raise",
    "ouro":  "node main\n    try\n        \"bye\" -\u003e Raise\n    end\nend\n",
    "output":  "",
    "exit":  2,
    "cpp":  "// runtime abort: uncaught raise",
    "cs":  "// runtime abort: uncaught raise",
    "py":  "# runtime abort: uncaught raise"
},
    "opt/concat-before":  {
                              "title":  "Before (less memory): repeated string + inside loop allocates each join",
                              "ouro":  "lineOut := \"\"\n\nnode AppendItem In[itemNo]\n    lineOut = lineOut + \"[#\"\n    lineOut = lineOut + \"ok]\"\nend\n\nnode main\n    0..4 ~\u003e AppendItem\n    [lineOut, \"\\n\"] -\u003c Print\nend\n",
                              "output":  "[#ok][#ok][#ok][#ok]\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() { std::string s; for (int i = 0; i \u003c 4; ++i) { s += \"[#\"; s += \"ok]\"; } std::cout \u003c\u003c s \u003c\u003c \"\\n\"; }\n",
                              "cs":  "string s = \"\"; for (int i = 0; i \u003c 4; i++) { s += \"[#\"; s += \"ok]\"; } System.Console.Write(s + \"\\n\");\n",
                              "py":  "s = \"\"\nfor _ in range(4): s += \"[#\"; s += \"ok]\"\nprint(s)\n"
                          },
    "opt/concat-after":  {
                             "title":  "After (less memory): streaming chunks to Print avoids building intermediate strings",
                             "ouro":  "node StreamItem In[itemNo]\n    [\"[#\", \"ok]\"] -\u003c Print\nend\n\nnode main\n    0..4 ~\u003e StreamItem\n    \"\\n\" -\u003e Print\nend\n",
                             "output":  "[#ok][#ok][#ok][#ok]\n",
                             "exit":  0,
                             "cpp":  "#include \u003ciostream\u003e\nint main() { for (int i = 0; i \u003c 4; ++i) std::cout \u003c\u003c \"[#ok]\"; std::cout \u003c\u003c \"\\n\"; }\n",
                             "cs":  "for (int i = 0; i \u003c 4; i++) System.Console.Write(\"[#ok]\");\nSystem.Console.Write(\"\\n\");\n",
                             "py":  "for _ in range(4): print(\"[#ok]\", end=\"\")\nprint()\n"
                         },
    "opt/struct-before":  {
                              "title":  "Before (less memory): sequential field writes allocate 4 struct copies",
                              "ouro":  "struct node CrateSpec\n    Int64 lenCm\n    Int64 widCm\n    Int64 hgtCm\nend\n\nnode main\n    crate := [0, 0, 0] -\u003c CrateSpec\n    crate.lenCm = 40\n    crate.widCm = 30\n    crate.hgtCm = 20\n    [crate.lenCm, \"x\", crate.widCm, \"x\", crate.hgtCm, \"\\n\"] -\u003c Print\nend\n",
                              "output":  "40x30x20\n",
                              "exit":  0,
                              "cpp":  "#include \u003ciostream\u003e\nstruct CrateSpec { long long lenCm, widCm, hgtCm; };\nint main() { CrateSpec c{0,0,0}; c.lenCm=40; c.widCm=30; c.hgtCm=20; std::cout \u003c\u003c c.lenCm \u003c\u003c \"x\" \u003c\u003c c.widCm \u003c\u003c \"x\" \u003c\u003c c.hgtCm \u003c\u003c \"\\n\"; }\n",
                              "cs":  "struct CrateSpec { public long L, W, H; }\nvar c = new CrateSpec(); c.L = 40; c.W = 30; c.H = 20;\nSystem.Console.Write($\"{c.L}x{c.W}x{c.H}\\n\");\n",
                              "py":  "from dataclasses import dataclass\n@dataclass\nclass CrateSpec: l: int = 0; w: int = 0; h: int = 0\nc = CrateSpec(); c.l = 40; c.w = 30; c.h = 20\nprint(f\"{c.l}x{c.w}x{c.h}\\n\", end=\"\")\n"
                          },
    "opt/struct-after":  {
                             "title":  "After (less memory): single [a, b, c] -\u003c Struct allocates once",
                             "ouro":  "struct node CrateSpec\n    Int64 lenCm\n    Int64 widCm\n    Int64 hgtCm\nend\n\nnode main\n    crate := [40, 30, 20] -\u003c CrateSpec\n    [crate.lenCm, \"x\", crate.widCm, \"x\", crate.hgtCm, \"\\n\"] -\u003c Print\nend\n",
                             "output":  "40x30x20\n",
                             "exit":  0,
                             "cpp":  "#include \u003ciostream\u003e\nstruct CrateSpec { long long lenCm, widCm, hgtCm; };\nint main() { CrateSpec c{40, 30, 20}; std::cout \u003c\u003c c.lenCm \u003c\u003c \"x\" \u003c\u003c c.widCm \u003c\u003c \"x\" \u003c\u003c c.hgtCm \u003c\u003c \"\\n\"; }\n",
                             "cs":  "struct CrateSpec { public long L, W, H; public CrateSpec(long l, long w, long h) { L = l; W = w; H = h; } }\nvar c = new CrateSpec(40, 30, 20);\nSystem.Console.Write($\"{c.L}x{c.W}x{c.H}\\n\");\n",
                             "py":  "from dataclasses import dataclass\n@dataclass\nclass CrateSpec: l: int; w: int; h: int\nc = CrateSpec(40, 30, 20)\nprint(f\"{c.l}x{c.w}x{c.h}\\n\", end=\"\")\n"
                         },
    "opt/range-before":  {
                             "title":  "Before (less memory): materializing index array before iterating",
                             "ouro":  "sumSquares := 0\n\nnode AddSquare In[k]\n    sumSquares = sumSquares + k * k\nend\n\nnode main\n    indices := [0, 1, 2, 3, 4]\n    indices ~\u003e AddSquare\n    [\"sum=\", sumSquares, \"\\n\"] -\u003c Print\nend\n",
                             "output":  "sum=30\n",
                             "exit":  0,
                             "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() { long long s = 0; for (long long k : std::vector\u003clong long\u003e{0,1,2,3,4}) s += k*k; std::cout \u003c\u003c \"sum=\" \u003c\u003c s \u003c\u003c \"\\n\"; }\n",
                             "cs":  "long s = 0; foreach (var k in new long[] {0,1,2,3,4}) s += k * k; System.Console.Write($\"sum={s}\\n\");\n",
                             "py":  "s = sum(k * k for k in [0, 1, 2, 3, 4])\nprint(f\"sum={s}\\n\", end=\"\")\n"
                         },
    "opt/range-after":  {
                            "title":  "After (less memory): half-open range 0..5 ~\u003e iterates with zero array allocation",
                            "ouro":  "sumSquares := 0\n\nnode AddSquare In[k]\n    sumSquares = sumSquares + k * k\nend\n\nnode main\n    0..5 ~\u003e AddSquare\n    [\"sum=\", sumSquares, \"\\n\"] -\u003c Print\nend\n",
                            "output":  "sum=30\n",
                            "exit":  0,
                            "cpp":  "#include \u003ciostream\u003e\nint main() { long long s = 0; for (long long k = 0; k \u003c 5; ++k) s += k*k; std::cout \u003c\u003c \"sum=\" \u003c\u003c s \u003c\u003c \"\\n\"; }\n",
                            "cs":  "long s = 0; for (long k = 0; k \u003c 5; k++) s += k * k; System.Console.Write($\"sum={s}\\n\");\n",
                            "py":  "s = sum(k * k for k in range(5))\nprint(f\"sum={s}\\n\", end=\"\")\n"
                        },
    "opt/list-alias-before":  {
                                  "title":  "Before (less memory): pushing onto a superseded list snapshot forces reallocation",
                                  "ouro":  "seedNum := 0\n\nnode NextEven Out[v]\n    seedNum = seedNum + 2\n    v := seedNum\nend\n\nnode main\n    headList := Int64 List[]\n    headList \u003c~ NextEven\n    staleSnap := headList\n    headList \u003c~ NextEven\n    staleSnap \u003c~ NextEven\n    staleSnap -\u003e Print\nend\n",
                                  "output":  "Index 0 [2]\nIndex 1 [6]\n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() { std::vector\u003clong long\u003e a{2}; auto stale = a; a.push_back(4); stale.push_back(6); for (size_t i=0;i\u003cstale.size();++i) std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\" \u003c\u003c stale[i] \u003c\u003c \"]\\n\"; }\n",
                                  "cs":  "using System.Collections.Generic;\nvar a = new List\u003clong\u003e { 2 }; var stale = new List\u003clong\u003e(a); a.Add(4); stale.Add(6);\nfor (int i = 0; i \u003c stale.Count; i++) System.Console.Write($\"Index {i} [{stale[i]}]\\n\");\n",
                                  "py":  "a = [2]; stale = list(a); a.append(4); stale.append(6)\nfor i, v in enumerate(stale): print(f\"Index {i} [{v}]\\n\", end=\"\")\n"
                              },
    "opt/list-alias-after":  {
                                 "title":  "After (less memory): linear appends to one head share capacity in place",
                                 "ouro":  "seedNum := 0\n\nnode NextEven Out[v]\n    seedNum = seedNum + 2\n    v := seedNum\nend\n\nnode main\n    headList := Int64 List[]\n    headList \u003c~ NextEven\n    headList \u003c~ NextEven\n    headList -\u003e Print\nend\n",
                                 "output":  "Index 0 [2]\nIndex 1 [4]\n",
                                 "exit":  0,
                                 "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() { std::vector\u003clong long\u003e head{2, 4}; for (size_t i=0;i\u003chead.size();++i) std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\" \u003c\u003c head[i] \u003c\u003c \"]\\n\"; }\n",
                                 "cs":  "using System.Collections.Generic;\nvar head = new List\u003clong\u003e { 2, 4 };\nfor (int i = 0; i \u003c head.Count; i++) System.Console.Write($\"Index {i} [{head[i]}]\\n\");\n",
                                 "py":  "head = [2, 4]\nfor i, v in enumerate(head): print(f\"Index {i} [{v}]\\n\", end=\"\")\n"
                             },
    "opt/cache-before":  {
                             "title":  "Before (faster): recomputing constant base tax factor on every loop step",
                             "ouro":  "batchSum := 0\n\nnode CalcBaseRate In[dummy] Out[rate]\n    rate := (2 ** 6) + (15 * 3) - 9\nend\n\nnode AddWeighted In[n]\n    r := n -\u003e CalcBaseRate\n    batchSum = batchSum + r + n\nend\n\nnode main\n    0..5 ~\u003e AddWeighted\n    [\"total=\", batchSum, \"\\n\"] -\u003c Print\nend\n",
                             "output":  "total=510\n",
                             "exit":  0,
                             "cpp":  "#include \u003ciostream\u003e\nlong long calcBase(long long) { return 64 + 45 - 9; }\nint main() { long long s = 0; for (int n = 0; n \u003c 5; ++n) s += calcBase(n) + n; std::cout \u003c\u003c \"total=\" \u003c\u003c s \u003c\u003c \"\\n\"; }\n",
                             "cs":  "long CalcBase(long _) =\u003e 64 + 45 - 9;\nlong s = 0; for (long n = 0; n \u003c 5; n++) s += CalcBase(n) + n; System.Console.Write($\"total={s}\\n\");\n",
                             "py":  "def calc_base(_): return 64 + 45 - 9\ns = sum(calc_base(n) + n for n in range(5))\nprint(f\"total={s}\\n\", end=\"\")\n"
                         },
    "opt/cache-after":  {
                            "title":  "After (faster): zero-arg \u003c- runs once and caches Out in global slot",
                            "ouro":  "batchSum := 0\ncachedRate := 0\n\nnode BaseRate Out[rate]\n    rate := (2 ** 6) + (15 * 3) - 9\nend\n\nnode AddWeighted In[n]\n    batchSum = batchSum + cachedRate + n\nend\n\nnode main\n    cachedRate \u003c- BaseRate\n    0..5 ~\u003e AddWeighted\n    [\"total=\", batchSum, \"\\n\"] -\u003c Print\nend\n",
                            "output":  "total=510\n",
                            "exit":  0,
                            "cpp":  "#include \u003ciostream\u003e\nint main() { const long long r = 64 + 45 - 9; long long s = 0; for (int n = 0; n \u003c 5; ++n) s += r + n; std::cout \u003c\u003c \"total=\" \u003c\u003c s \u003c\u003c \"\\n\"; }\n",
                            "cs":  "long r = 64 + 45 - 9, s = 0; for (long n = 0; n \u003c 5; n++) s += r + n; System.Console.Write($\"total={s}\\n\");\n",
                            "py":  "r = 64 + 45 - 9\ns = sum(r + n for n in range(5))\nprint(f\"total={s}\\n\", end=\"\")\n"
                        },
    "opt/guard-before":  {
                             "title":  "Before (more readable): overlapping boolean flags and repeated assignments",
                             "ouro":  "node main\n    windKph := 72\n    isCalm := windKph \u003c 20\n    isGale := windKph \u003e= 60\n    banner := \"Moderate\"\n    banner -[ isCalm \u003c- \"Calm\" ]\n    banner -[ isGale \u003c- \"Gale\" ]\n    [\"Alert: \", banner, \"\\n\"] -\u003c Print\nend\n",
                             "output":  "Alert: Gale\n",
                             "exit":  0,
                             "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() { long long w=72; bool c=w\u003c20, g=w\u003e=60; std::string b=\"Moderate\"; if(c) b=\"Calm\"; if(g) b=\"Gale\"; std::cout \u003c\u003c \"Alert: \" \u003c\u003c b \u003c\u003c \"\\n\"; }\n",
                             "cs":  "long w=72; bool c=w\u003c20, g=w\u003e=60; string b=\"Moderate\"; if(c) b=\"Calm\"; if(g) b=\"Gale\"; System.Console.Write($\"Alert: {b}\\n\");\n",
                             "py":  "w = 72; c, g = w \u003c 20, w \u003e= 60; b = \"Moderate\"\nif c: b = \"Calm\"\nif g: b = \"Gale\"\nprint(f\"Alert: {b}\\n\", end=\"\")\n"
                         },
    "opt/guard-after":  {
                            "title":  "After (more readable): single ordered multi-arm guard with true fallback",
                            "ouro":  "node main\n    windKph := 72\n    banner := \"\"\n    banner -[ windKph \u003e= 60 \u003c- \"Gale\" | windKph \u003c 20 \u003c- \"Calm\" | true \u003c- \"Moderate\" ]\n    [\"Alert: \", banner, \"\\n\"] -\u003c Print\nend\n",
                            "output":  "Alert: Gale\n",
                            "exit":  0,
                            "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() { long long w=72; std::string b = (w\u003e=60)?\"Gale\":(w\u003c20)?\"Calm\":\"Moderate\"; std::cout \u003c\u003c \"Alert: \" \u003c\u003c b \u003c\u003c \"\\n\"; }\n",
                            "cs":  "long w=72; string b = w\u003e=60 ? \"Gale\" : w\u003c20 ? \"Calm\" : \"Moderate\"; System.Console.Write($\"Alert: {b}\\n\");\n",
                            "py":  "w = 72\nb = \"Gale\" if w \u003e= 60 else (\"Calm\" if w \u003c 20 else \"Moderate\")\nprint(f\"Alert: {b}\\n\", end=\"\")\n"
                        },
    "errors/ch1002-unterminated-str":  {
                                           "title":  "CH1002: unterminated string literal",
                                           "ouro":  "node main\n    msg := \"open quote\nend\n",
                                           "errorCode":  "CH1002",
                                           "errorLine":  2,
                                           "output":  "main.ouro:2:12: error CH1002: unterminated string literal\n   |\n 2 |     msg := \"open quote\n   |            ^^^^^^^^^^^ string starts here\n   |\n reason: The string that starts here has no closing \u0027\"\u0027 before the end of the line.\n   help: close it with a second quote: \"text\"\n\n1 error\n",
                                           "cpp":  "// C++: error: missing terminating \" character\n",
                                           "cs":  "// C#: error CS1010: Newline in constant\n",
                                           "py":  "# Python: SyntaxError: unterminated string literal\n"
                                       },
    "errors/ch1003-bad-char":  {
                                   "title":  "CH1003: empty or unterminated character literal",
                                   "ouro":  "node main\n    c := \u0027\u0027\nend\n",
                                   "errorCode":  "CH1003",
                                   "errorLine":  2,
                                   "output":  "main.ouro:2:10: error CH1003: unterminated char literal\n   |\n 2 |     c := \u0027\u0027\n   |          ^^ char starts here\n   |\n reason: A char literal holds one character between single quotes, and this one is not closed.\n   help: close it with a second quote: \u0027a\u0027\n\n1 error\n",
                                   "cpp":  "// C++: error: empty character constant\n",
                                   "cs":  "// C#: error CS1011: Empty character literal\n",
                                   "py":  "# Python has no separate char literal\n"
                               },
    "errors/ch1104-missing-end":  {
                                      "title":  "CH1104: missing end closing a node block",
                                      "ouro":  "node main\n    v := 1\n",
                                      "errorCode":  "CH1104",
                                      "errorLine":  3,
                                      "output":  "main.ouro:3:1: error CH1104: expected \u0027end\u0027\n   |\n 3 | \n   | ^\n   |\n reason: The body of node \u0027main\u0027 ends at the end of the file, but every node body is closed by\n         \u0027end\u0027.\n   help: add \u0027end\u0027 after the last statement of \u0027main\u0027\n\n1 error\n",
                                      "cpp":  "// C++: error: expected \u0027}\u0027 at end of input\n",
                                      "cs":  "// C#: error CS1513: } expected\n",
                                      "py":  "# Python relies on indentation\n"
                                  },
    "errors/ch1103-block-comment":  {
                                        "title":  "CH1103: C-style /* */ block comments are not supported",
                                        "ouro":  "node main\n    /* not valid */\n    x := 1\nend\n",
                                        "errorCode":  "CH1103",
                                        "errorLine":  2,
                                        "output":  "main.ouro:2:5: error CH1103: expected statement in node body\n   |\n 2 |     /* not valid */\n   |     ^^\n   |\n reason: Found \u0027/\u0027, which cannot start a statement.\n   help: write a statement such as: x := 1; comments start with // because /* */ is not supported\n\nmain.ouro:2:6: error CH1103: expected statement in node body\n   |\n 2 |     /* not valid */\n   |      ^\n   |\n reason: Found \u0027*\u0027, which cannot start a statement.\n   help: write a statement such as: x := 1; comments start with // because /* */ is not supported\n\nmain.ouro:2:19: error CH1114: expected expression\n   |\n 2 |     /* not valid */\n   |                   ^\n   |\n reason: A value is required here, but found \u0027/\u0027.\n   help: write a literal, a binding name or an operation: 1 or count + 1\n\nmain.ouro:2:20: error CH1114: expected expression\n   |\n 2 |     /* not valid */\n   |                    ^\n   |\n reason: A value is required here, but found the end of the line.\n   help: write a literal, a binding name or an operation: 1 or count + 1\n\nmain.ouro:2:8: error CH1103: expected statement in node body\n   |\n 2 |     /* not valid */\n   |        ^^^\n   |\n reason: Found \u0027not\u0027, which cannot start a statement.\n   help: write a statement such as: x := 1; comments start with // because /* */ is not supported\n\nmain.ouro:2:19: error CH1114: expected expression\n   |\n 2 |     /* not valid */\n   |                   ^\n   |\n reason: A value is required here, but found \u0027/\u0027.\n   help: write a literal, a binding name or an operation: 1 or count + 1\n\nmain.ouro:2:20: error CH1114: expected expression\n   |\n 2 |     /* not valid */\n   |                    ^\n   |\n reason: A value is required here, but found the end of the line.\n   help: write a literal, a binding name or an operation: 1 or count + 1\n\nmain.ouro:2:12: error CH1103: expected statement in node body\n   |\n 2 |     /* not valid */\n   |            ^^^^^\n   |\n reason: Found \u0027valid\u0027, which cannot start a statement.\n   help: write a statement such as: x := 1; comments start with // because /* */ is not supported\n\nmain.ouro:2:18: error CH1103: expected statement in node body\n   |\n 2 |     /* not valid */\n   |                  ^^\n   |\n reason: Found \u0027*\u0027, which cannot start a statement.\n   help: write a statement such as: x := 1; comments start with // because /* */ is not supported\n\nmain.ouro:2:19: error CH1103: expected statement in node body\n   |\n 2 |     /* not valid */\n   |                   ^\n   |\n reason: Found \u0027/\u0027, which cannot start a statement.\n   help: write a statement such as: x := 1; comments start with // because /* */ is not supported\n\n10 errors\n",
                                        "cpp":  "// Use // single-line comments in Ouroboros\n",
                                        "cs":  "// Use // single-line comments in Ouroboros\n",
                                        "py":  "# Use // single-line comments in Ouroboros\n"
                                    },
    "errors/ch2001-no-main":  {
                                  "title":  "CH2001: missing node main entry point",
                                  "ouro":  "node Helper Out[v]\n    v := 5\nend\n",
                                  "errorCode":  "CH2001",
                                  "errorLine":  1,
                                  "output":  "main.ouro:1:1: error CH2001: program requires node main\n   |\n 1 | node Helper Out[v]\n   | ^^^^\n   |\n reason: Execution starts at a node named \u0027main\u0027, and no file of the program declares one.\n   help: add an entry node to the .ouro file:\n           node main\n               [\"Hello\\n\"] -\u003c Print\n           end\n\n1 error\n",
                                  "cpp":  "// C++ linker error: undefined reference to main\n",
                                  "cs":  "// C#: error CS5001: Program does not contain a static \u0027Main\u0027 method\n",
                                  "py":  "# Python runs top-level statements directly\n"
                              },
    "errors/ch2003-dup-node":  {
                                   "title":  "CH2003: duplicate node declaration",
                                   "ouro":  "node Ping\nend\n\nnode Ping\nend\n\nnode main\nend\n",
                                   "errorCode":  "CH2003",
                                   "errorLine":  4,
                                   "output":  "main.ouro:4:1: error CH2003: duplicate node \u0027Ping\u0027\n   |\n 4 | node Ping\n   | ^^^^\n   |\n reason: Node names are unique in a program, and another node called \u0027Ping\u0027 is declared in the same\n         file.\n   help: rename one of the two nodes, for example \u0027Ping2\u0027\n\n1 error\n",
                                   "cpp":  "// C++: error: redefinition of \u0027void ping()\u0027\n",
                                   "cs":  "// C#: error CS0111: Type already defines a member called \u0027Ping\u0027\n",
                                   "py":  "# Python silently overwrites the earlier def\n"
                               },
    "errors/ch2201-undefined-name":  {
                                         "title":  "CH2201: referencing an undeclared variable or node",
                                         "ouro":  "node main\n    mysteryVal -\u003e Print\nend\n",
                                         "errorCode":  "CH2201",
                                         "errorLine":  2,
                                         "output":  "main.ouro:2:5: error CH2201: undefined name \u0027mysteryVal\u0027\n   |\n 2 |     mysteryVal -\u003e Print\n   |     ^^^^^^^^^^ not declared\n   |\n reason: \u0027mysteryVal\u0027 is not declared as a binding, input port or file-scope constant before this\n         use.\n   help: declare it first: mysteryVal := 0\n\n1 error\n",
                                         "cpp":  "// C++: error: \u0027mysteryVal\u0027 was not declared in this scope\n",
                                         "cs":  "// C#: error CS0103: The name \u0027mysteryVal\u0027 does not exist in the current context\n",
                                         "py":  "# Python: NameError: name \u0027mystery_val\u0027 is not defined\n"
                                     },
    "errors/ch2220-neg-pow":  {
                                  "title":  "CH2220: negative integer exponent",
                                  "ouro":  "node main\n    inv := 2 ** -3\nend\n",
                                  "errorCode":  "CH2220",
                                  "errorLine":  2,
                                  "output":  "main.ouro:2:14: error CH2220: integer exponent cannot be negative\n   |\n 2 |     inv := 2 ** -3\n   |              ^^\n   |\n reason: An integer raised to a negative power has no integer result.\n   help: use a non-negative exponent, or a float base: 2.0 ** -1\n\n1 error\n",
                                  "cpp":  "// Use float base/exponent: std::pow(2.0, -3.0)\n",
                                  "cs":  "// Use double: System.Math.Pow(2.0, -3.0)\n",
                                  "py":  "# Python returns 0.125; Ouroboros keeps ** closed over integers\n"
                              },
    "errors/ch2210-lit-overflow":  {
                                       "title":  "CH2210: integer literal exceeds ascribed width",
                                       "ouro":  "node main\n    Int8 small := 200\nend\n",
                                       "errorCode":  "CH2210",
                                       "errorLine":  2,
                                       "output":  "main.ouro:2:10: error CH2210: value 200 does not fit \u0027small\u0027 (Int8)\n   |\n 2 |     Int8 small := 200\n   |          ^^^^^ out of range for Int8\n   |\n reason: Int8 holds -128 to 127, so 200 is out of range.\n   help: use a value from -128 to 127, or declare a wider type such as Int16\n\n1 error\n",
                                       "cpp":  "// C++ -Woverflow warns/truncates\n",
                                       "cs":  "// C#: error CS0031: Constant value \u0027200\u0027 cannot be converted to a \u0027sbyte\u0027\n",
                                       "py":  "# Python ints have arbitrary precision\n"
                                   },
    "errors/ch2212-immut-assign":  {
                                       "title":  "CH2212: reassigning immutable =: binding",
                                       "ouro":  "node main\n    taxCap =: 500\n    taxCap = 600\nend\n",
                                       "errorCode":  "CH2212",
                                       "errorLine":  3,
                                       "output":  "main.ouro:3:5: error CH2212: cannot assign to immutable \u0027taxCap\u0027 (Int64)\n   |\n 3 |     taxCap = 600\n   |     ^^^^^^ immutable\n   |\n reason: \u0027taxCap\u0027 was declared with \u0027=:\u0027, which makes it immutable, so it can never be assigned\n         again.\n   help: declare it with \u0027:=\u0027 to make it mutable: taxCap := ...\n\n1 error\n",
                                       "cpp":  "// C++: const long long taxCap = 500;\n",
                                       "cs":  "// C#: const long taxCap = 500;\n",
                                       "py":  "# Python: typing.Final\n"
                                   },
    "errors/ch2223-cond-not-bool":  {
                                        "title":  "CH2223: non-boolean while condition",
                                        "ouro":  "ticks := 3\n\nnode TickDown\n    ticks--\nend\n\nnode main\n    ~[ ticks ]~\u003e TickDown\nend\n",
                                        "errorCode":  "CH2223",
                                        "errorLine":  8,
                                        "output":  "main.ouro:8:5: error CH2223: while condition must be bool, got Int64\n   |\n 8 |     ~[ ticks ]~\u003e TickDown\n   |     ^^ Int64\n   |\n reason: The condition between \u0027~[\u0027 and \u0027]~\u003e\u0027 decides whether the loop runs again, so it must be a\n         bool, but it has type Int64.\n   help: compare the value to get a bool: ~[ count \u003e 0 ]~\u003e Step\n\n1 error\n",
                                        "cpp":  "// Ouroboros requires explicit bool comparison like ticks \u003e 0\n",
                                        "cs":  "// C#: error CS0029: Cannot implicitly convert type \u0027long\u0027 to \u0027bool\u0027\n",
                                        "py":  "# Python treats non-zero int as truthy; Ouroboros requires bool\n"
                                    },
    "errors/ch2221-void-expr":  {
                                    "title":  "CH2221: wiring a void node or Print into a binding expression",
                                    "ouro":  "node LogDone In[x]\n    x -\u003e Print\nend\n\nnode main\n    val := 1 -\u003e LogDone\nend\n",
                                    "errorCode":  "CH2221",
                                    "errorLine":  6,
                                    "output":  "main.ouro:6:12: error CH2221: wire used as a value requires exactly one output from the target node\n   |\n 6 |     val := 1 -\u003e LogDone\n   |            ^\n   |\n reason: A wire used as a value yields the output of \u0027LogDone\u0027, which must have exactly one, but\n         \u0027LogDone\u0027 declares 0 outputs.\n   help: give \u0027LogDone\u0027 an output: node LogDone Out[result]\n\n1 error\n",
                                    "cpp":  "// C++: error: void value not ignored as it ought to be\n",
                                    "cs":  "// C#: error CS0815: Cannot assign void to an implicitly-typed variable\n",
                                    "py":  "# Python functions without return yield None\n"
                                },
    "errors/ch2227-exit-input":  {
                                     "title":  "CH2227: an exit code that is not an integer",
                                     "ouro":  "node main\n    \"2\" -\u003e Exit\nend\n",
                                     "errorCode":  "CH2227",
                                     "errorLine":  2,
                                     "output":  "main.ouro:2:5: error CH2227: the exit code must be an integer, not string\n   |\n 2 |     \"2\" -\u003e Exit\n   |     ^^^ string\n   |\n reason: \u0027Exit\u0027 sets the process status, which is a whole number, and this value has type string.\n   help: wire an integer: 2 -\u003e Exit\n\n1 error\n",
                                     "cpp":  "// C++ std::exit(int) does not accept a string status\n",
                                     "cs":  "// C# Environment.Exit(int) does not accept a string status\n",
                                     "py":  "# Python sys.exit(\"2\") compiles, prints the text and exits with status 1\n"
                                 },
    "errors/ch2241-record-mut":  {
                                     "title":  "CH2241: mutating a field on a record node",
                                     "ouro":  "record node SensorId\n    Int64 chipNum\nend\n\nnode main\n    sid := 77 -\u003e SensorId\n    sid.chipNum = 88\nend\n",
                                     "errorCode":  "CH2241",
                                     "errorLine":  7,
                                     "output":  "main.ouro:7:5: error CH2241: cannot mutate field \u0027chipNum\u0027 on immutable record \u0027SensorId\u0027\n   |\n 7 |     sid.chipNum = 88\n   |     ^^^\n   |\n reason: \u0027SensorId\u0027 is a record node: its fields are fixed when the record is built and can never be\n         assigned.\n   help: declare \u0027SensorId\u0027 as a struct node to allow field assignment: struct node SensorId ... end\n\n1 error\n",
                                     "cpp":  "// Change \u0027record node\u0027 to \u0027struct node\u0027 when mutation is needed\n",
                                     "cs":  "// Change \u0027record node\u0027 to \u0027struct node\u0027 when mutation is needed\n",
                                     "py":  "# Change \u0027record node\u0027 to \u0027struct node\u0027 when mutation is needed\n"
                                 },
    "errors/ch2250-hetero-array":  {
                                       "title":  "CH2250: mixed element types in an array literal",
                                       "ouro":  "node main\n    mixed := [10, \"ten\"]\nend\n",
                                       "errorCode":  "CH2250",
                                       "errorLine":  2,
                                       "output":  "main.ouro:2:19: error CH2250: array elements must share one type: expected Int64, found string\n   |\n 2 |     mixed := [10, \"ten\"]\n   |                   ^^^^^ string\n   |\n reason: An array holds one element type, and the first element fixed it as Int64, but this element\n         is string.\n   help: make every element the same type: [1, 2, 3] or [\"a\", \"b\"]\n\n1 error\n",
                                       "cpp":  "// C++: std::vector elements must share one type\n",
                                       "cs":  "// C#: array elements must share one type\n",
                                       "py":  "# Python lists allow mixed types; Ouroboros arrays are homogeneous\n"
                                   },
    "errors/ch2226-extra-input":  {
                                      "title":  "CH2226: more values than In ports",
                                      "ouro":  "node Square In[n] Out[sq]\n    sq := n * n\nend\n\nnode main\n    result := [3, 4] -\u003c Square\n    result -\u003e Print\nend\n",
                                      "errorCode":  "CH2226",
                                      "errorLine":  6,
                                      "output":  "main.ouro:6:15: error CH2226: \u0027Square\u0027 has 1 In port but 2 values were supplied\n   |\n 6 |     result := [3, 4] -\u003c Square\n   |               ^\n   |\n reason: A call supplies one value per In port at most, and \u0027Square\u0027 declares 1 port.\n   help: supply at most 1 value(s), or add ports: node Square In[a, b]\n\n1 error\n",
                                      "cpp":  "// C++: error: too many arguments to function \u0027square\u0027\nlong long square(long long n) { return n * n; }\nint main() { auto result = square(3, 4); }\n",
                                      "cs":  "// C#: error CS1501: No overload for method \u0027Square\u0027 takes 2 arguments\nstatic long Square(long n) =\u003e n * n;\nvar result = Square(3, 4);\n",
                                      "py":  "# Python: TypeError: square() takes 1 positional argument but 2 were given\ndef square(n): return n * n\nresult = square(3, 4)\n"
                                  },
    "errors/ch2255-take-out-param-node":  {
                                              "title":  "CH2255: \u003c- on a node that declares In[...]",
                                              "ouro":  "node Counter In[start] Out[value]\n    value := 10\nend\n\nnode main\n    total := 0\n    total \u003c- Counter\nend\n",
                                              "errorCode":  "CH2255",
                                              "errorLine":  7,
                                              "output":  "main.ouro:7:5: error CH2255: \u0027\u003c-\u0027 runs \u0027Counter\u0027 without inputs, but it declares In[...]; feed it with \u0027-\u003e\u0027 or \u0027-\u003c\u0027\n   |\n 7 |     total \u003c- Counter\n   |     ^^^^^\n   |\n reason: \u0027\u003c-\u0027 runs \u0027Counter\u0027 once with nothing wired in, but \u0027Counter\u0027 declares In ports it must be\n         fed.\n   help: feed it values with a wire: value -\u003e Counter\n\n1 error\n",
                                              "cpp":  "// C++: a function with a parameter cannot be called with none\nlong long counter(long long start) { return 10; }\nint main() { long long total = counter(); }  // error: too few arguments\n",
                                              "cs":  "// C#: error CS7036: There is no argument given that corresponds to the required parameter \u0027start\u0027\nstatic long Counter(long start) =\u003e 10;\nlong total = Counter();\n",
                                              "py":  "# Python: TypeError: counter() missing 1 required positional argument: \u0027start\u0027\ndef counter(start): return 10\ntotal = counter()\n"
                                          },
    "errors/ch1001-unknown-escape":  {
                                         "title":  "CH1001: unknown escape in a string literal",
                                         "ouro":  "node main\n    \"C:\\data\" -\u003e Print\nend\n",
                                         "errorCode":  "CH1001",
                                         "errorLine":  2,
                                         "output":  "main.ouro:2:8: error CH1001: unknown escape \u0027\\d\u0027\n   |\n 2 |     \"C:\\data\" -\u003e Print\n   |        ^\n   |\n reason: \u0027\\d\u0027 is not an escape sequence; strings and chars accept \\n, \\r, \\t, \\\\, \\\" and \\\u0027.\n   help: write a literal backslash as \\\\, for example: \"C:\\\\temp\"\n\n1 error\n",
                                         "cpp":  "// C++: warning: unknown escape sequence \u0027\\d\u0027 (the compiler keeps the \u0027d\u0027)\n#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c \"C:\\data\"; }\n",
                                         "cs":  "// C#: error CS1009: Unrecognized escape sequence\nSystem.Console.Write(\"C:\\data\");\n",
                                         "py":  "# Python: SyntaxWarning: invalid escape sequence \u0027\\d\u0027 (the backslash is kept)\nprint(\"C:\\data\", end=\"\")\n"
                                     },
    "errors/ch2210-negative-literal":  {
                                           "title":  "CH2210: negative literal below the type minimum",
                                           "ouro":  "node main\n    UInt8 channel := -1\n    channel -\u003e Print\nend\n",
                                           "errorCode":  "CH2210",
                                           "errorLine":  2,
                                           "output":  "main.ouro:2:11: error CH2210: value -1 does not fit \u0027channel\u0027 (UInt8)\n   |\n 2 |     UInt8 channel := -1\n   |           ^^^^^^^ out of range for UInt8\n   |\n reason: UInt8 holds 0 to 255, so -1 is out of range.\n   help: unsigned types cannot hold negative values; use a signed type such as Int64\n\n1 error\n",
                                           "cpp":  "// C++: unsigned char channel = -1; compiles and silently becomes 255\nunsigned char channel = static_cast\u003cunsigned char\u003e(-1);\n",
                                           "cs":  "// C#: error CS0031: Constant value \u0027-1\u0027 cannot be converted to a \u0027byte\u0027\nbyte channel = -1;\n",
                                           "py":  "# Python ints have arbitrary precision, so no range check applies\nchannel = -1\n"
                                       },
    "guide/types-signed-minimums":  {
                                        "title":  "The most negative value of every signed width fits",
                                        "ouro":  "node main\n    Int8 low8 := -128\n    Int16 low16 := -32768\n    Int32 low32 := -2147483648\n    Int64 low64 := -9223372036854775808\n    [low8, \" \", low16, \" \", low32, \" \", low64, \"\\n\"] -\u003c Print\nend\n",
                                        "output":  "-128 -32768 -2147483648 -9223372036854775808\n",
                                        "exit":  0,
                                        "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    int8_t low8 = INT8_MIN;\n    int16_t low16 = INT16_MIN;\n    int32_t low32 = INT32_MIN;\n    int64_t low64 = INT64_MIN;\n    std::cout \u003c\u003c (int)low8 \u003c\u003c \" \" \u003c\u003c low16 \u003c\u003c \" \" \u003c\u003c low32 \u003c\u003c \" \" \u003c\u003c low64 \u003c\u003c \"\\n\";\n}\n",
                                        "cs":  "sbyte low8 = sbyte.MinValue;\nshort low16 = short.MinValue;\nint low32 = int.MinValue;\nlong low64 = long.MinValue;\nSystem.Console.Write($\"{low8} {low16} {low32} {low64}\\n\");\n",
                                        "py":  "low8, low16, low32, low64 = -128, -32768, -2147483648, -9223372036854775808\nprint(f\"{low8} {low16} {low32} {low64}\")\n"
                                    },
    "guide/wiring-extra-inputs-err":  {
                                          "title":  "Too many inputs for a node is CH2226",
                                          "ouro":  "node Greeting In[name] Out[text]\n    text := \"Hello, \" + name\nend\n\nnode main\n    text := [\"Ada\", \"Lovelace\"] -\u003c Greeting\n    text -\u003e Print\nend\n",
                                          "errorCode":  "CH2226",
                                          "errorLine":  6,
                                          "output":  "main.ouro:6:13: error CH2226: \u0027Greeting\u0027 has 1 In port but 2 values were supplied\n   |\n 6 |     text := [\"Ada\", \"Lovelace\"] -\u003c Greeting\n   |             ^\n   |\n reason: A call supplies one value per In port at most, and \u0027Greeting\u0027 declares 1 port.\n   help: supply at most 1 value(s), or add ports: node Greeting In[a, b]\n\n1 error\n",
                                          "cpp":  "// C++: error: too many arguments to function \u0027greeting\u0027\nstd::string greeting(std::string name) { return \"Hello, \" + name; }\nauto text = greeting(\"Ada\", \"Lovelace\");\n",
                                          "cs":  "// C#: error CS1501: No overload for method \u0027Greeting\u0027 takes 2 arguments\nstatic string Greeting(string name) =\u003e \"Hello, \" + name;\nvar text = Greeting(\"Ada\", \"Lovelace\");\n",
                                          "py":  "# Python: TypeError: greeting() takes 1 positional argument but 2 were given\ndef greeting(name): return \"Hello, \" + name\ntext = greeting(\"Ada\", \"Lovelace\")\n"
                                      },
    "guide/wiring-take-out-param-err":  {
                                            "title":  "\u003e- needs a source node without In[...]",
                                            "ouro":  "node Dimensions In[scale] Out[width, height]\n    width := 640\n    height := 480\nend\n\nnode main\n    w := 0\n    h := 0\n    Dimensions \u003e- [w, h]\nend\n",
                                            "errorCode":  "CH2255",
                                            "errorLine":  9,
                                            "output":  "main.ouro:9:5: error CH2255: \u0027\u003e-\u0027 runs \u0027Dimensions\u0027 without inputs, but it declares In[...]; feed it with \u0027-\u003e\u0027 or \u0027-\u003c\u0027\n   |\n 9 |     Dimensions \u003e- [w, h]\n   |     ^^^^^^^^^^\n   |\n reason: \u0027\u003e-\u0027 runs \u0027Dimensions\u0027 once with nothing wired in, but \u0027Dimensions\u0027 declares In ports it\n         must be fed.\n   help: feed it values with a wire: value -\u003e Dimensions\n\n1 error\n",
                                            "cpp":  "// C++: a function with a parameter cannot be called with none\nstd::pair\u003cint, int\u003e dimensions(int scale) { return {640, 480}; }\nauto [w, h] = dimensions();  // error: too few arguments\n",
                                            "cs":  "// C#: error CS7036: There is no argument given that corresponds to the required parameter \u0027scale\u0027\nstatic (int, int) Dimensions(int scale) =\u003e (640, 480);\nvar (w, h) = Dimensions();\n",
                                            "py":  "# Python: TypeError: dimensions() missing 1 required positional argument: \u0027scale\u0027\ndef dimensions(scale): return (640, 480)\nw, h = dimensions()\n"
                                        },
    "guide/operators-zero-div":  {
                                     "title":  "Division and remainder by zero rules",
                                     "ouro":  "node main\n    intDivZero := 42 / 0\n    intModZero := 42 % 0\n    fltDivZero := 1.5 / 0.0\n    fltModZero := 5.5 % 0.0\n    [intDivZero, \" \", intModZero, \" \", fltDivZero, \" \", fltModZero, \"\\n\"] -\u003c Print\nend\n",
                                     "output":  "0 0 Infinity NaN\n",
                                     "exit":  0,
                                     "cpp":  "#include \u003ccmath\u003e\n#include \u003ciostream\u003e\nint main() {\n    // Integer / 0 and % 0 are undefined behaviour in C++; Ouroboros defines both as 0.\n    long long intDivZero = 0, intModZero = 0;\n    double fltDivZero = 1.5 / 0.0;           // IEEE infinity (C++ prints inf)\n    double fltModZero = std::fmod(5.5, 0.0); // IEEE NaN (C++ prints nan)\n    std::cout \u003c\u003c intDivZero \u003c\u003c \" \" \u003c\u003c intModZero \u003c\u003c \" \" \u003c\u003c fltDivZero \u003c\u003c \" \" \u003c\u003c fltModZero \u003c\u003c \"\\n\";\n}\n",
                                     "cs":  "// C# throws DivideByZeroException for integers; Ouroboros yields 0.\nlong intDivZero = 0, intModZero = 0;\ndouble fltDivZero = 1.5 / 0.0;  // Infinity\ndouble fltModZero = 5.5 % 0.0;  // NaN\nSystem.Console.Write($\"{intDivZero} {intModZero} {fltDivZero} {fltModZero}\\n\");\n",
                                     "py":  "# Python raises ZeroDivisionError for every / and % by zero; Ouroboros follows IEEE for floats.\nint_div_zero = 0\nint_mod_zero = 0\nflt_div_zero = float(\u0027inf\u0027)\nflt_mod_zero = float(\u0027nan\u0027)\nprint(int_div_zero, int_mod_zero, \u0027Infinity\u0027 if flt_div_zero == float(\u0027inf\u0027) else flt_div_zero, \u0027NaN\u0027 if flt_mod_zero != flt_mod_zero else flt_mod_zero)\n"
                                 },
    "guide/nodes-typed-ports":  {
                                    "title":  "Optional typed In[...] and Out[...] ports",
                                    "ouro":  "node FormatAlert In[bool isCritical, Int32 retries, string label] Out[string line]\n    tag := \"INFO\"\n    tag -[ isCritical \u003c- \"CRIT\" | retries \u003e 2 \u003c- \"WARN\" ]\n    line := tag + \": \" + label\nend\n\nnode main\n    a := [true, 0, \"pump halted\"] -\u003c FormatAlert\n    b := [false, 3, \"retry limit\"] -\u003c FormatAlert\n    [a, \"\\n\", b, \"\\n\"] -\u003c Print\nend\n",
                                    "output":  "CRIT: pump halted\nWARN: retry limit\n",
                                    "exit":  0,
                                    "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\n#include \u003cstring\u003e\nstd::string formatAlert(bool isCritical, int32_t retries, const std::string\u0026 label) {\n    std::string tag = isCritical ? \"CRIT\" : (retries \u003e 2 ? \"WARN\" : \"INFO\");\n    return tag + \": \" + label;\n}\nint main() {\n    std::cout \u003c\u003c formatAlert(true, 0, \"pump halted\") \u003c\u003c \"\\n\"\n              \u003c\u003c formatAlert(false, 3, \"retry limit\") \u003c\u003c \"\\n\";\n}\n",
                                    "cs":  "static string FormatAlert(bool isCritical, int retries, string label) {\n    string tag = isCritical ? \"CRIT\" : (retries \u003e 2 ? \"WARN\" : \"INFO\");\n    return tag + \": \" + label;\n}\nSystem.Console.Write($\"{FormatAlert(true, 0, \"pump halted\")}\\n{FormatAlert(false, 3, \"retry limit\")}\\n\");\n",
                                    "py":  "def format_alert(is_critical: bool, retries: int, label: str) -\u003e str:\n    tag = \"CRIT\" if is_critical else (\"WARN\" if retries \u003e 2 else \"INFO\")\n    return f\"{tag}: {label}\"\nprint(format_alert(True, 0, \"pump halted\"))\nprint(format_alert(False, 3, \"retry limit\"))\n"
                                },
    "errors/ch2223-guard-non-bool":  {
                                         "title":  "CH2223: guard condition must be bool",
                                         "ouro":  "node Alert\n    \"alert\\n\" -\u003e Print\nend\n\nnode main\n    count := 3\n    -[ count -\u003e Alert ]-\nend\n",
                                         "errorCode":  "CH2223",
                                         "errorLine":  7,
                                         "output":  "main.ouro:7:8: error CH2223: guard condition must be bool, got Int64\n   |\n 7 |     -[ count -\u003e Alert ]-\n   |        ^^^^^ Int64\n   |\n reason: A guard arm runs only when its condition holds, so the condition must be a bool, but it has\n         type Int64.\n   help: compare the value to get a bool: -[ count \u003e 0 -\u003e Go ]-\n\n1 error\n",
                                         "cpp":  "// C++ converts non-zero integers to true implicitly\nif (count) alert();\n",
                                         "cs":  "// C#: error CS0029: Cannot implicitly convert type \u0027long\u0027 to \u0027bool\u0027\nif (count) Alert();\n",
                                         "py":  "# Python treats non-zero integers as truthy\nif count: alert()\n"
                                     },
    "errors/ch2255-guard-target-needs-in":  {
                                                "title":  "CH2255: guard arm cannot run Print or a node with In[...]",
                                                "ouro":  "node main\n    isReady := true\n    -[ isReady -\u003e Print ]-\nend\n",
                                                "errorCode":  "CH2255",
                                                "errorLine":  3,
                                                "output":  "main.ouro:3:8: error CH2255: guard arm runs \u0027Print\u0027 without inputs, but it requires input; use \u0027-\u003e\u0027 or \u0027-\u003c\u0027 as a statement\n   |\n 3 |     -[ isReady -\u003e Print ]-\n   |        ^^^^^^^\n   |\n reason: A guard arm runs its node with no inputs, and \u0027Print\u0027 needs something to print.\n   help: print from a statement instead: -[ ready -\u003e Go ]- and [\"hi\\n\"] -\u003c Print\n\n1 error\n",
                                                "cpp":  "// Wrap the print in a zero-arg helper node, or route to a helper that takes no inputs\nvoid announceReady() { std::cout \u003c\u003c \"ready\\n\"; }\nif (isReady) announceReady();\n",
                                                "cs":  "// A zero-parameter helper matches statement-guard arms in Ouroboros\nstatic void AnnounceReady() =\u003e System.Console.Write(\"ready\\n\");\nif (isReady) AnnounceReady();\n",
                                                "py":  "# Wrap side effects that need arguments in a zero-input helper node\ndef announce_ready(): print(\"ready\")\nif is_ready: announce_ready()\n"
                                            },
    "errors/ch2256-guard-unused-dest":  {
                                            "title":  "CH2256: destination before -[ requires at least one <- arm",
                                            "ouro":  "node Warn\n    \"low fuel\\n\" -\u003e Print\nend\n\nnode main\n    isLow := true\n    isLow -[ isLow -\u003e Warn ]\nend\n",
                                            "errorCode":  "CH2256",
                                            "errorLine":  7,
                                            "output":  "main.ouro:7:5: error CH2256: guard destination \u0027isLow\u0027 before \u0027-[\u0027 requires at least one \u0027\u003c-\u0027 arm; omit \u0027isLow\u0027 for a statement guard\n   |\n 7 |     isLow -[ isLow -\u003e Warn ]\n   |     ^^^^^\n   |\n reason: \u0027isLow\u0027 before \u0027-[\u0027 is the binding that \u0027\u003c-\u0027 arms assign to, and this guard has no \u0027\u003c-\u0027\n         arm.\n   help: drop \u0027isLow\u0027 for a statement guard, or add an assign arm: isLow -[ ready \u003c- 1 ]\n\n1 error\n",
                                            "cpp":  "// Omit the destination variable when branching to a void action:\nif (isLow) warn();\n",
                                            "cs":  "// Omit the destination variable when branching to a void action:\nif (isLow) Warn();\n",
                                            "py":  "# Omit the destination variable when branching to an action:\nif is_low: warn()\n"
                                        },
    "guide/guards-fallback":  {
                                "title":  "Fallback arm without a condition in an assignment guard",
                                "ouro":  "node main\n    isBreaking := false\n    msg := \"\"\n    msg -[ isBreaking \u003c- \"Brake locked\\n\" | \u003c- \"Brake unlocked\\n\" ]\n    msg -\u003e Print\nend\n",
                                "output":  "Brake unlocked\n",
                                "exit":  0,
                                "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    bool isBreaking = false;\n    std::string msg = isBreaking ? \"Brake locked\\n\" : \"Brake unlocked\\n\";\n    std::cout \u003c\u003c msg;\n}\n",
                                "cs":  "bool isBreaking = false;\nstring msg = isBreaking ? \"Brake locked\\n\" : \"Brake unlocked\\n\";\nSystem.Console.Write(msg);\n",
                                "py":  "is_breaking = False\nmsg = \"Brake locked\\n\" if is_breaking else \"Brake unlocked\\n\"\nprint(msg, end=\"\")\n"
                            },
    "errors/ch1128-guard-fallback-not-last":  {
                                "title":  "CH1128: a fallback arm must be the last arm of a guard",
                                "ouro":  "node main\n    msg := \"\"\n    msg -[ \u003c- \"Brake unlocked\\n\" | true \u003c- \"Brake locked\\n\" ]\n    msg -\u003e Print\nend\n",
                                "errorCode":  "CH1128",
                                "errorLine":  3,
                                "output":  "main.ouro:3:12: error CH1128: a fallback arm (no condition) must be the last arm of the guard\n   |\n 3 |     msg -[ \u003c- \"Brake unlocked\\n\" | true \u003c- \"Brake locked\\n\" ]\n   |            ^^\n   |\n reason: A fallback arm always holds, so any arm after it could never run.\n   help: move the fallback arm to the end of the guard: -[ ready -\u003e Go | Stop ]-\n\n1 error\n",
                                "cpp":  "// else must come last in an if / else if chain:\nstd::string msg = isBreaking ? \"Brake locked\\n\" : \"Brake unlocked\\n\";\n",
                                "cs":  "// else must come last in an if / else if chain:\nstring msg = isBreaking ? \"Brake locked\\n\" : \"Brake unlocked\\n\";\n",
                                "py":  "# else must come last in an if / elif chain:\nmsg = \"Brake locked\\n\" if is_breaking else \"Brake unlocked\\n\"\n"
                            },
    "errors/ch2208-equality-mixed-types":  {
                                               "title":  "CH2208: == and != need operands of the same kind",
                                               "ouro":  "node main\n    count := 3\n    label := \"3\"\n    (count == label) -\u003e Print\nend\n",
                                               "errorCode":  "CH2208",
                                               "errorLine":  4,
                                               "output":  "main.ouro:4:12: error CH2208: operator \u0027==\u0027 cannot compare a number (Int64) with a string (string)\n   |\n 4 |     (count == label) -\u003e Print\n   |            ^^\n   |\n reason: Both operands of \u0027==\u0027 must belong to the same family (number, bool, char or string), but\n         the left is number and the right is string.\n   help: compare like with like: count == 1\n\n1 error\n",
                                               "cpp":  "// does not compile: no operator== for int and std::string\nbool same = (count == label);\n",
                                               "cs":  "// CS0019: operator \u0027==\u0027 cannot be applied to int and string\nbool same = count == label;\n",
                                               "py":  "# compiles, always False; Ouroboros rejects it\nsame = count == label\n"
                                           },
    "errors/ch1129-guard-empty":  {
                                      "title":  "CH1129: a guard needs at least one arm",
                                      "ouro":  "node main\n    ready := true\n    -[ ]-\nend\n",
                                      "errorCode":  "CH1129",
                                      "errorLine":  3,
                                      "output":  "main.ouro:3:5: error CH1129: a guard needs at least one arm between \u0027-[\u0027 and \u0027]-\u0027\n   |\n 3 |     -[ ]-\n   |     ^^\n   |\n reason: A guard with no arms would never do anything.\n   help: add an arm: -[ ready -\u003e Go ]-\n\n1 error\n",
                                      "cpp":  "// an if needs a condition:\nif () { }  // error\n",
                                      "cs":  "// an if needs a condition:\nif () { }  // error\n",
                                      "py":  "# a bare \u0027if:\u0027 is a syntax error\nif:\n    pass\n"
                                  },
    "errors/ch1133-guard-trailing-pipe":  {
                                              "title":  "CH1133: a | must be followed by another guard arm",
                                              "ouro":  "node Stop\n    Exit\nend\n\nnode main\n    ready := false\n    -[ ready -\u003e Stop | ]-\nend\n",
                                              "errorCode":  "CH1133",
                                              "errorLine":  7,
                                              "output":  "main.ouro:7:22: error CH1133: \u0027|\u0027 must be followed by another guard arm; remove the trailing \u0027|\u0027\n   |\n 7 |     -[ ready -\u003e Stop | ]-\n   |                      ^\n   |\n reason: \u0027|\u0027 separates guard arms, and nothing follows this one.\n   help: delete the \u0027|\u0027 or add the arm that follows it\n\n1 error\n",
                                              "cpp":  "// a dangling else-if is a syntax error:\nif (ready) { stop(); } else if { }  // error\n",
                                              "cs":  "// a dangling else-if is a syntax error:\nif (ready) { Stop(); } else if { }  // error\n",
                                              "py":  "# a dangling elif is a syntax error:\nif ready:\n    stop()\nelif:\n    pass\n"
                                          },
    "errors/ch1134-file-scope-assign-after-main":  {
                                                       "title":  "CH1134: file-scope = after node main",
                                                       "ouro":  "node main\nend\n\ntotal := 1\ntotal = 2\n",
                                                       "errorCode":  "CH1134",
                                                       "errorLine":  5,
                                                       "output":  "main.ouro:5:1: error CH1134: \u0027=\u0027 at file scope is not allowed after \u0027node main\u0027\n   |\n 5 | total = 2\n   | ^^^^^\n   |\n reason: File-scope bindings are set up before \u0027main\u0027 runs, so an assignment written after \u0027node\n         main\u0027 could never take effect there.\n   help: write it above \u0027node main\u0027, or move it inside a node body\n\n1 error\n",
                                                       "cpp":  "// globals are set up before main runs:\nint total = 1;\nint main() { return 0; }\n",
                                                       "cs":  "// static fields are initialized before Main runs:\nstatic int total = 1;\nstatic void Main() { }\n",
                                                       "py":  "# module-level statements run top to bottom before main():\ntotal = 1\ntotal = 2\n"
                                                   },
    "errors/ch2257-recursive-untyped-out":  {
                                                "title":  "CH2257: a recursive node must type its Out ports",
                                                "ouro":  "node Self In[Int64 n] Out[r]\n    -[ n \u003c= 0 -\u003e Exit ]-\n    sub := n - 1\n    next := sub -\u003e Self\n    r := next\nend\n\nnode main\n    res := 3 -\u003e Self\n    res -\u003e Print\nend\n",
                                                "errorCode":  "CH2257",
                                                "errorLine":  1,
                                                "output":  "main.ouro:1:27: error CH2257: node \u0027Self\u0027 calls itself, so output \u0027r\u0027 needs an explicit type; write Out[Type r]\n   |\n 1 | node Self In[Int64 n] Out[r]\n   |                           ^\n   |\n reason: The type of \u0027r\u0027 would depend on itself through the call cycle, so it cannot be inferred.\n   help: declare the type on the port: node Self Out[Int64 r]\n\n1 error\n",
                                                "cpp":  "// a recursive function must name its return type:\nauto f(int n) { return n \u003e 0 ? f(n - 1) : 0; }  // error\n",
                                                "cs":  "// a recursive lambda must name its return type:\nvar f = (int n) =\u003e n \u003e 0 ? f(n - 1) : 0;  // error\n",
                                                "py":  "# Python needs no return type, Ouroboros does:\ndef f(n):\n    return f(n - 1) if n \u003e 0 else 0\n"
                                            },
    "guide/nodes-recursive-typed":  {
                                        "title":  "Mutually recursive nodes with typed Out ports",
                                        "ouro":  "cur := 3\nacc := 0\n\nnode Done\nend\n\nnode Step\n    acc = acc + cur\n    cur = cur - 1\n    sub := cur -\u003e SumDown\n    acc = sub\nend\n\nnode SumDown In[Int64 dummy] Out[Int64 r]\n    -[ cur \u003e 0 -\u003e Step | Done ]-\n    r := acc\nend\n\nnode main\n    ans := 0 -\u003e SumDown\n    ans -\u003e Print\nend\n",
                                        "output":  "6",
                                        "exit":  0,
                                        "cpp":  "long sum_down(long n) { return n == 0 ? 0 : n + sum_down(n - 1); }\n",
                                        "cs":  "static long SumDown(long n) =\u003e n == 0 ? 0 : n + SumDown(n - 1);\n",
                                        "py":  "def sum_down(n):\n    return 0 if n == 0 else n + sum_down(n - 1)\n"
                                    },
    "guide/types-typed-collections":  {
                                          "title":  "Typed declarations of arrays, lists, and structs",
                                          "ouro":  "struct node Point\n    Int32 x\n    Int32 y\nend\n\nnode main\n    Int32[] scores := [90, 85, 70]\n    Int64 List totals := Int64 List[]\n    Point origin := [0, 0] -\u003c Point\n    scores -\u003e Print\n    totals -\u003e Print\n    [origin.x, \" \", origin.y, \"\\n\"] -\u003c Print\nend\n",
                                          "output":  "Index 0 [90]\nIndex 1 [85]\nIndex 2 [70]\nEmpty list\n0 0\n",
                                          "exit":  0,
                                          "cpp":  "std::array\u003cint32_t, 3\u003e scores = {90, 85, 70};\nstd::vector\u003cint64_t\u003e totals;\nPoint origin{0, 0};\n",
                                          "cs":  "int[] scores = { 90, 85, 70 };\nvar totals = new List\u003clong\u003e();\nvar origin = new Point(0, 0);\n",
                                          "py":  "scores: list[int] = [90, 85, 70]\ntotals: list[int] = []\norigin = Point(0, 0)\n"
                                      },
    "guide/operators-char-order":  {
                                       "title":  "Ordering chars by Unicode scalar value",
                                       "ouro":  "node main\n    grade := \u0027B\u0027\n    [(grade \u003e= \u0027A\u0027), \" \", (grade \u003c \u0027a\u0027), \" \", (grade == \u0027B\u0027), \"\\n\"] -\u003c Print\nend\n",
                                       "output":  "true true true\n",
                                       "exit":  0,
                                       "cpp":  "bool ok = grade \u003e= \u0027A\u0027;\nbool upper = grade \u003c \u0027a\u0027;\n",
                                       "cs":  "bool ok = grade \u003e= \u0027A\u0027;\nbool upper = grade \u003c \u0027a\u0027;\n",
                                       "py":  "ok = grade \u003e= \u0027A\u0027\nupper = grade \u003c \u0027a\u0027\n"
                                   },
    "guide/print-wire":  {
                         "title":  "Printing an expression with a print wire",
                          "ouro":  "node main\n    score := 93\n    a := 20\n    b := 22\n    -[ 32 \u003e 52 ]-\u003e Print\n    \"\\n\" -\u003e Print\n    -[ score \u003e= 90 ]-\u003e Print\n    \"\\n\" -\u003e Print\n    -[ a + b ]-\u003e Print\n    \"\\n\" -\u003e Print\nend\n",
                         "output":  "false\ntrue\n42\n",
                         "exit":  0,
                         "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long score = 93, a = 20, b = 22;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c (32 \u003e 52) \u003c\u003c \"\\n\";\n    std::cout \u003c\u003c (score \u003e= 90) \u003c\u003c \"\\n\";\n    std::cout \u003c\u003c (a + b) \u003c\u003c \"\\n\";\n}\n",
                         "cs":  "using System;\nlong score = 93, a = 20, b = 22;\nConsole.Write((32 \u003e 52).ToString().ToLower() + \"\\n\");\nConsole.Write((score \u003e= 90).ToString().ToLower() + \"\\n\");\nConsole.Write((a + b) + \"\\n\");\n",
                         "py":  "score, a, b = 93, 20, 22\nprint(str(32 \u003e 52).lower())\nprint(str(score \u003e= 90).lower())\nprint(a + b)\n"
                         },
    "guide/print-wire-guard-assign":  {
                                      "title":  "Assigning with a guard, then printing the result",
                                       "ouro":  "node main\n    score := 85\n    grade := \"F\"\n    grade -[ score \u003e= 90 \u003c- \"A\" | score \u003e= 80 \u003c- \"B\" ]-\u003e Print\n    \"\\n\" -\u003e Print\n    grade -[ score \u003e= 95 \u003c- \"A+\" ] -\u003e Print\n    \"\\n\" -\u003e Print\nend\n",
                                      "output":  "B\nB\n",
                                      "exit":  0,
                                      "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    long long score = 85;\n    std::string grade = \"F\";\n    if (score \u003e= 90) grade = \"A\"; else if (score \u003e= 80) grade = \"B\";\n    std::cout \u003c\u003c grade \u003c\u003c \"\\n\";\n    if (score \u003e= 95) grade = \"A+\";\n    std::cout \u003c\u003c grade \u003c\u003c \"\\n\";\n}\n",
                                      "cs":  "using System;\nlong score = 85;\nstring grade = \"F\";\nif (score \u003e= 90) grade = \"A\"; else if (score \u003e= 80) grade = \"B\";\nConsole.Write(grade + \"\\n\");\nif (score \u003e= 95) grade = \"A+\";\nConsole.Write(grade + \"\\n\");\n",
                                      "py":  "score = 85\ngrade = \"F\"\nif score \u003e= 90:\n    grade = \"A\"\nelif score \u003e= 80:\n    grade = \"B\"\nprint(grade)\nif score \u003e= 95:\n    grade = \"A+\"\nprint(grade)\n"
                                      },
    "tokens-punct/printclose-min":  {
                                    "title":  "Printing a comparison with ]-\u003e",
                                     "ouro":  "node main\n    -[ 32 \u003e 52 ]-\u003e Print\nend\n",
                                    "output":  "false",
                                    "exit":  0,
                                    "cpp":  "#include \u003ciostream\u003e\nint main() { std::cout \u003c\u003c std::boolalpha \u003c\u003c (32 \u003e 52); }\n",
                                    "cs":  "System.Console.Write((32 \u003e 52).ToString().ToLower());\n",
                                    "py":  "print(str(32 \u003e 52).lower(), end=\"\")\n"
                                    },
    "tokens-punct/printclose-real":  {
                                     "title":  "Tank limit report with ]-\u003e",
                                      "ouro":  "node main\n    tankC := 41\n    limitC := 40\n    -[ tankC \u003e limitC ]-\u003e Print\n    \"\\n\" -\u003e Print\n    -[ tankC - limitC ]-\u003e Print\n    \"\\n\" -\u003e Print\nend\n",
                                     "output":  "true\n1\n",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long tankC = 41, limitC = 40;\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c (tankC \u003e limitC) \u003c\u003c \"\\n\";\n    std::cout \u003c\u003c (tankC - limitC) \u003c\u003c \"\\n\";\n}\n",
                                     "cs":  "using System;\nlong tankC = 41, limitC = 40;\nConsole.Write((tankC \u003e limitC).ToString().ToLower() + \"\\n\");\nConsole.Write((tankC - limitC) + \"\\n\");\n",
                                     "py":  "tank_c, limit_c = 41, 40\nprint(str(tank_c \u003e limit_c).lower())\nprint(tank_c - limit_c)\n"
                                     },
    "errors/ch1139-print-wire-empty":  {
                                       "title":  "CH1139: a print wire needs an expression",
                                        "ouro":  "node main\n    -[]-\u003e Print\nend\n",
                                       "errorCode":  "CH1139",
                                       "errorLine":  2,
                                       "output":  "main.ouro:2:5: error CH1139: a print wire needs an expression between \u0027-[\u0027 and \u0027]-\u003e\u0027\n   |\n 2 |     -[]-\u003e Print\n   |     ^^^\n   |\n reason: A print wire evaluates one expression and prints the result, and an empty bracket has\n         nothing to print.\n   help: put the value to print in the bracket: -[ 32 \u003e 52 ]-\u003e Print\n\n1 error\n",
                                       "cpp":  "// There must be a value to print:\nstd::cout \u003c\u003c std::boolalpha \u003c\u003c (32 \u003e 52);\n",
                                       "cs":  "// There must be a value to print:\nConsole.Write((32 \u003e 52).ToString().ToLower());\n",
                                       "py":  "# There must be a value to print:\nprint(str(32 \u003e 52).lower())\n"
                                       },
    "errors/ch1145-print-wire-value-on-left":  {
                                               "title":  "CH1145: a print wire takes no value before -[",
                                                "ouro":  "node main\n    score := 93\n    score -[ score \u003e= 90 ]-\u003e Print\nend\n",
                                               "errorCode":  "CH1145",
                                               "errorLine":  3,
                                               "output":  "main.ouro:3:5: error CH1145: a print wire takes no value before \u0027-[\u0027\n   |\n 3 |     score -[ score \u003e= 90 ]-\u003e Print\n   |     ^^^^^\n   |\n reason: The bracket of a print wire is the only source of the printed value, so nothing may be\n         written before \u0027-[\u0027.\n   help: move the value into the bracket: -[ score \u003e= 90 ]-\u003e Print\n\n1 error\n",
                                               "cpp":  "// Print the comparison, not the variable:\nstd::cout \u003c\u003c std::boolalpha \u003c\u003c (score \u003e= 90);\n",
                                               "cs":  "// Print the comparison, not the variable:\nConsole.Write((score \u003e= 90).ToString().ToLower());\n",
                                               "py":  "# Print the comparison, not the variable:\nprint(str(score \u003e= 90).lower())\n"
                                               },
    "errors/ch1146-print-wire-two-expressions":  {
                                                 "title":  "CH1146: a print wire holds exactly one expression",
                                                  "ouro":  "node main\n    a := 1\n    b := 2\n    -[ a, b ]-\u003e Print\nend\n",
                                                 "errorCode":  "CH1146",
                                                 "errorLine":  4,
                                                 "output":  "main.ouro:4:9: error CH1146: a print wire holds exactly one expression\n   |\n 4 |     -[ a, b ]-\u003e Print\n   |         ^\n   |\n reason: The bracket of a print wire ends after one expression, but found \u0027,\u0027; a print wire has no\n         arms, no separators and no second value.\n   help: keep one expression in the bracket and print the others with separate print wires: -[ a + b\n         ]-\u003e Print\n\n1 error\n",
                                                 "cpp":  "// One expression per print:\nstd::cout \u003c\u003c a \u003c\u003c b;\n",
                                                 "cs":  "// One expression per print:\nConsole.Write(a); Console.Write(b);\n",
                                                 "py":  "# One expression per print:\nprint(a, b)\n"
                                                 },
    "errors/ch1147-print-wire-target-not-yet":  {
                                                "title":  "CH1147: only Print can follow ]-\u003e",
                                                 "ouro":  "node Show In[v]\n    v -\u003e Print\nend\n\nnode main\n    -[ 1 + 2 ]-\u003e Show\nend\n",
                                                "errorCode":  "CH1147",
                                                "errorLine":  6,
                                                "output":  "main.ouro:6:18: error CH1147: \u0027Show\u0027 is not yet implemented as the target of a print wire\n   |\n 6 |     -[ 1 + 2 ]-\u003e Show\n   |                  ^^^^\n   |\n reason: Only Print can follow \u0027]-\u003e\u0027 in stage 0, and \u0027Show\u0027 is a different node.\n   help: end the wire at Print: -[ expression ]-\u003e Print\n\n1 error\n",
                                                "cpp":  "// Send the value to another function instead:\nshow(1 + 2);\n",
                                                "cs":  "// Send the value to another function instead:\nShow(1 + 2);\n",
                                                "py":  "# Send the value to another function instead:\nshow(1 + 2)\n"
                                                },
    "guide/collections-list-literal":  {
                                           "title":  "List literal, indexing and Count",
                                           "ouro":  "node main\n    scores := Int64 List[70, 85, 92]\n    scores[1] = 88\n    [scores[0], \" \", scores[1], \" \", scores[2], \" of \", scores.Count, \"\\n\"] -\u003c Print\nend\n",
                                           "output":  "70 88 92 of 3\n",
                                           "exit":  0,
                                           "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003clong long\u003e scores{70, 85, 92};\n    scores[1] = 88;\n    std::cout \u003c\u003c scores[0] \u003c\u003c \u0027 \u0027 \u003c\u003c scores[1] \u003c\u003c \u0027 \u0027 \u003c\u003c scores[2] \u003c\u003c \" of \" \u003c\u003c scores.size() \u003c\u003c \"\\n\";\n}\n",
                                           "cs":  "var scores = new List\u003clong\u003e { 70, 85, 92 };\nscores[1] = 88;\nConsole.Write($\"{scores[0]} {scores[1]} {scores[2]} of {scores.Count}\\n\");\n",
                                           "py":  "scores = [70, 85, 92]\nscores[1] = 88\nprint(f\"{scores[0]} {scores[1]} {scores[2]} of {len(scores)}\")\n"
                                       },
    "guide/collections-list-edit":  {
                                        "title":  "List Insert, RemoveAt and Contains",
                                        "ouro":  "node main\n    scores := Int64 List[70, 85, 92]\n    [0, 60] -\u003c scores.Insert\n    (scores.Count - 1) -\u003e scores.RemoveAt\n    has := 85 -\u003e scores.Contains\n    gone := 92 -\u003e scores.Contains\n    scores -\u003e Print\n    [has, \" \", gone, \"\\n\"] -\u003c Print\nend\n",
                                        "output":  "Index 0 [60]\nIndex 1 [70]\nIndex 2 [85]\ntrue false\n",
                                        "exit":  0,
                                        "cpp":  "#include \u003calgorithm\u003e\n#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003clong long\u003e scores{70, 85, 92};\n    scores.insert(scores.begin() + 0, 60);\n    scores.erase(scores.begin() + (scores.size() - 1));\n    bool has = std::find(scores.begin(), scores.end(), 85) != scores.end();\n    bool gone = std::find(scores.begin(), scores.end(), 92) != scores.end();\n    for (size_t i = 0; i \u003c scores.size(); ++i) std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\" \u003c\u003c scores[i] \u003c\u003c \"]\\n\";\n    std::cout \u003c\u003c std::boolalpha \u003c\u003c has \u003c\u003c \u0027 \u0027 \u003c\u003c gone \u003c\u003c \"\\n\";\n}\n",
                                        "cs":  "var scores = new List\u003clong\u003e { 70, 85, 92 };\nscores.Insert(0, 60);\nscores.RemoveAt(scores.Count - 1);\nbool has = scores.Contains(85);\nbool gone = scores.Contains(92);\nfor (int i = 0; i \u003c scores.Count; i++) Console.Write($\"Index {i} [{scores[i]}]\\n\");\nConsole.Write($\"{has.ToString().ToLower()} {gone.ToString().ToLower()}\\n\");\n",
                                        "py":  "scores = [70, 85, 92]\nscores.insert(0, 60)\ndel scores[len(scores) - 1]\nhas = 85 in scores\ngone = 92 in scores\nfor i, v in enumerate(scores):\n    print(f\"Index {i} [{v}]\")\nprint(str(has).lower(), str(gone).lower())\n"
                                    },
    "guide/collections-index-err":  {
                                        "title":  "Compile error: a string used as an index",
                                        "ouro":  "node main\n    xs := [1, 2]\n    xs[\"a\"] -\u003e Print\nend\n",
                                        "errorCode":  "CH2259",
                                        "errorLine":  3,
                                        "output":  "main.ouro:3:8: error CH2259: an index must be an integer, got string\n   |\n 3 |     xs[\"a\"] -\u003e Print\n   |        ^^^ string\n   |\n reason: Elements are numbered from 0 and the position is an integer, but this index has type\n         string.\n   help: use an integer: scores[1] or scores[i]\n\n1 error\n",
                                        "cpp":  "// C++: std::vector::operator[] does not accept a std::string index\n",
                                        "cs":  "// C#: a List\u003cT\u003e index must be an int; a string does not compile\n",
                                        "py":  "# Python: a str index raises TypeError at run time (mypy rejects it earlier)\n"
                                    },
    "guide/loops-for":  {
                            "title":  "For loop over a list",
                            "ouro":  "node main\n    scores := Int64 List[70, 85, 92]\n    scores[1] = 88\n    [0, 60] -\u003c scores.Insert\n    (scores.Count - 1) -\u003e scores.RemoveAt\n    ~[i := 0]~[i \u003c scores.Count]~[i++]~\u003e [i, \": \", scores[i], \"\\n\"] -\u003c Print\nend\n",
                            "output":  "0: 60\n1: 70\n2: 88\n",
                            "exit":  0,
                            "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003clong long\u003e scores{70, 85, 92};\n    scores[1] = 88;\n    scores.insert(scores.begin(), 60);\n    scores.pop_back();\n    for (long long i = 0; i \u003c (long long)scores.size(); i++) std::cout \u003c\u003c i \u003c\u003c \": \" \u003c\u003c scores[i] \u003c\u003c \"\\n\";\n}\n",
                            "cs":  "var scores = new List\u003clong\u003e { 70, 85, 92 };\nscores[1] = 88;\nscores.Insert(0, 60);\nscores.RemoveAt(scores.Count - 1);\nfor (long i = 0; i \u003c scores.Count; i++) Console.Write($\"{i}: {scores[(int)i]}\\n\");\n",
                            "py":  "scores = [70, 85, 92]\nscores[1] = 88\nscores.insert(0, 60)\ndel scores[-1]\ni = 0\nwhile i \u003c len(scores):\n    print(f\"{i}: {scores[i]}\")\n    i += 1\n"
                        },
    "guide/loops-for-break":  {
                                  "title":  "break and continue in a for loop",
                                  "ouro":  "node main\n    ~[i := 0]~[i \u003c 6]~[i++]~\u003e\n        -[ i == 1 -\u003e continue ]-\n        -[ i == 4 -\u003e break ]-\n        [i, \" \"] -\u003c Print\n    end\n    \"\\n\" -\u003e Print\nend\n",
                                  "output":  "0 2 3 \n",
                                  "exit":  0,
                                  "cpp":  "#include \u003ciostream\u003e\nint main() {\n    for (long long i = 0; i \u003c 6; i++) {\n        if (i == 1) continue;\n        if (i == 4) break;\n        std::cout \u003c\u003c i \u003c\u003c \u0027 \u0027;\n    }\n    std::cout \u003c\u003c \"\\n\";\n}\n",
                                  "cs":  "for (long i = 0; i \u003c 6; i++)\n{\n    if (i == 1) continue;\n    if (i == 4) break;\n    Console.Write($\"{i} \");\n}\nConsole.Write(\"\\n\");\n",
                                  "py":  "for i in range(6):\n    if i == 1:\n        continue\n    if i == 4:\n        break\n    print(i, end=\" \")\nprint()\n"
                              },
    "guide/loops-for-err":  {
                                "title":  "Compile error: a for header with two parts",
                                "ouro":  "node main\n    ~[i := 0]~[i \u003c 3]~\u003e i -\u003e Print\nend\n",
                                "errorCode":  "CH1152",
                                "errorLine":  2,
                                "output":  "main.ouro:2:5: error CH1152: a for-loop header has three parts, but this one has 2\n   |\n 2 |     ~[i := 0]~[i \u003c 3]~\u003e i -\u003e Print\n   |     ^^\n   |\n reason: A for loop is written ~[init]~[condition]~[step]~\u003e body, and this header has 2 parts.\n   help: write all three parts: ~[i := 0]~[i \u003c 3]~[i++]~\u003e Print; a loop with only a condition is a\n         while loop: ~[i \u003c 3]~\u003e Print\n\n1 error\n",
                                "cpp":  "// C++: for (long long i = 0; i \u003c 3;) leaves the step empty; Ouroboros needs all three parts\n",
                                "cs":  "// C#: for (long i = 0; i \u003c 3;) leaves the step empty; Ouroboros needs all three parts\n",
                                "py":  "# Python has no three-part loop header\n"
                            },
    "guide/loops-foreach":  {
        "title":  "For-each loop over a list, with and without the position",
        "ouro":  "node main\n    scores := Int64 List[92, 58, 85]\n    ~[ s : scores ]~\u003e [s, \" \"] -\u003c Print\n    \"\\n\" -\u003e Print\n    ~[ i, s : scores ]~\u003e [i, \":\", s, \" \"] -\u003c Print\n    \"\\n\" -\u003e Print\nend\n",
        "output":  "92 58 85 \n0:92 1:58 2:85 \n",
        "exit":  0,
        "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003clong long\u003e scores{92, 58, 85};\n    for (long long s : scores) std::cout \u003c\u003c s \u003c\u003c \u0027 \u0027;\n    std::cout \u003c\u003c \"\\n\";\n    for (size_t i = 0; i \u003c scores.size(); ++i) std::cout \u003c\u003c i \u003c\u003c \u0027:\u0027 \u003c\u003c scores[i] \u003c\u003c \u0027 \u0027;\n    std::cout \u003c\u003c \"\\n\";\n}\n",
        "cs":  "long[] scores = [92, 58, 85];\nforeach (var s in scores) Console.Write($\"{s} \");\nConsole.Write(\"\\n\");\nfor (int i = 0; i \u003c scores.Length; i++) Console.Write($\"{i}:{scores[i]} \");\nConsole.Write(\"\\n\");\n",
        "py":  "scores = [92, 58, 85]\nfor s in scores: print(s, end=\" \")\nprint()\nfor i, s in enumerate(scores): print(f\"{i}:{s}\", end=\" \")\nprint()\n"
    },
    "guide/loops-foreach-block":  {
        "title":  "For-each loop over a range with a block body, continue and break",
        "ouro":  "node main\n    total := 0\n    ~[ n : 1..10 ]~\u003e\n        -[ n % 2 == 0 -\u003e continue | n \u003e 7 -\u003e break ]-\n        total = total + n\n    end\n    total -\u003e Print\n    \"\\n\" -\u003e Print\nend\n",
        "output":  "16\n",
        "exit":  0,
        "cpp":  "#include \u003ciostream\u003e\nint main() {\n    long long total = 0;\n    for (long long n = 1; n \u003c 10; n++) {\n        if (n % 2 == 0) continue;\n        if (n \u003e 7) break;\n        total += n;\n    }\n    std::cout \u003c\u003c total \u003c\u003c \"\\n\";\n}\n",
        "cs":  "long total = 0;\nfor (long n = 1; n \u003c 10; n++)\n{\n    if (n % 2 == 0) continue;\n    if (n \u003e 7) break;\n    total += n;\n}\nConsole.Write($\"{total}\\n\");\n",
        "py":  "total = 0\nfor n in range(1, 10):\n    if n % 2 == 0:\n        continue\n    if n \u003e 7:\n        break\n    total += n\nprint(total)\n"
    },
    "guide/loops-foreach-err":  {
        "title":  "Compile error: assigning to the element of a for-each loop",
        "ouro":  "node main\n    ~[ s : [1, 2] ]~\u003e\n        s = 5\n    end\nend\n",
        "errorCode":  "CH2267",
        "errorLine":  3,
        "output":  "main.ouro:3:9: error CH2267: \u0027s\u0027 is the element of a for-each loop and cannot be assigned\n   |\n 3 |         s = 5\n   |         ^\n   |\n reason: A for-each loop gives \u0027s\u0027 a fresh value on every pass, so changing it would change nothing\n         but the current pass.\n   help: copy it to a binding you own and change that: copy := s\n\n1 error\n",
        "cpp":  "// C++: a range-for variable declared by value (for (long long s : xs)) is a copy too; Ouroboros rejects the assignment\n",
        "cs":  "// C#: assigning to a foreach variable is error CS1656; Ouroboros reports CH2267\n",
        "py":  "# Python lets the loop variable be reassigned; Ouroboros does not\n"
    },
    "tokens-punct/colon-min":  {
        "title":  "The colon separates the names from the collection",
        "ouro":  "node main\n    ~[ s : [1, 2, 3] ]~\u003e s -\u003e Print\nend\n",
        "output":  "123",
        "exit":  0,
        "cpp":  "#include \u003ciostream\u003e\nint main() { for (long long s : {1, 2, 3}) std::cout \u003c\u003c s; }\n",
        "cs":  "foreach (var s in new long[] { 1, 2, 3 }) Console.Write(s);\n",
        "py":  "for s in [1, 2, 3]: print(s, end=\"\")\n"
    },
    "tokens-punct/colon-real":  {
        "title":  "Position and element before the colon",
        "ouro":  "node main\n    names := string List[\"Maya\", \"Owen\"]\n    ~[ i, name : names ]~\u003e [i, \": \", name, \"\\n\"] -\u003c Print\nend\n",
        "output":  "0: Maya\n1: Owen\n",
        "exit":  0,
        "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003cstd::string\u003e names{\"Maya\", \"Owen\"};\n    for (size_t i = 0; i \u003c names.size(); ++i) std::cout \u003c\u003c i \u003c\u003c \": \" \u003c\u003c names[i] \u003c\u003c \"\\n\";\n}\n",
        "cs":  "string[] names = [\"Maya\", \"Owen\"];\nfor (int i = 0; i \u003c names.Length; i++) Console.Write($\"{i}: {names[i]}\\n\");\n",
        "py":  "names = [\"Maya\", \"Owen\"]\nfor i, name in enumerate(names): print(f\"{i}: {name}\")\n"
    },
    "cookbook/grade-report":  {
        "title":  "Grade report with a .nod module, a for-each loop, break and continue",
        "ouro":  "Import \"grades.nod\"\n\nnode main\n    scores := Int64 List[92, 58, 85, 101, 74, -1, 66]\n    graded := 0\n    passed := 0\n    total := 0\n\n    ~[i, s : scores]~\u003e\n        -[ s \u003c 0 -\u003e break | s \u003e 100 -\u003e continue ]-\n        grade := s -\u003e Letter\n        [i, \": \", s, \" \", grade, \"\\n\"] -\u003c Print\n        pass := 0\n        pass -[ s \u003e= 70 \u003c- 1 ]\n        passed = passed + pass\n        graded = graded + 1\n        total = total + s\n    end\n\n    [\"graded=\", graded, \" passed=\", passed, \" total=\", total, \"\\n\"] -\u003c Print\n    -[ passed == graded ]-\u003e Print\nend\n",
        "nod":  {
            "grades.nod":  "node Letter In[score] Out[grade]\n    grade := \"F\"\n    grade -[ score \u003e= 90 \u003c- \"A\" | score \u003e= 80 \u003c- \"B\" | score \u003e= 70 \u003c- \"C\" ]\nend\n"
        },
        "output":  "0: 92 A\n1: 58 F\n2: 85 B\n4: 74 C\ngraded=4 passed=3 total=309\nfalse",
        "exit":  0,
        "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\n#include \u003cvector\u003e\nstd::string letter(long long score) { return score \u003e= 90 ? \"A\" : score \u003e= 80 ? \"B\" : score \u003e= 70 ? \"C\" : \"F\"; }\nint main() {\n    std::vector\u003clong long\u003e scores{92, 58, 85, 101, 74, -1, 66};\n    long long graded = 0, passed = 0, total = 0;\n    for (size_t i = 0; i \u003c scores.size(); ++i) {\n        long long s = scores[i];\n        if (s \u003c 0) break;\n        if (s \u003e 100) continue;\n        std::cout \u003c\u003c i \u003c\u003c \": \" \u003c\u003c s \u003c\u003c \" \" \u003c\u003c letter(s) \u003c\u003c \"\\n\";\n        if (s \u003e= 70) passed++;\n        graded++;\n        total += s;\n    }\n    std::cout \u003c\u003c \"graded=\" \u003c\u003c graded \u003c\u003c \" passed=\" \u003c\u003c passed \u003c\u003c \" total=\" \u003c\u003c total \u003c\u003c \"\\n\";\n    std::cout \u003c\u003c (passed == graded ? \"true\" : \"false\");\n}\n",
        "cs":  "string Letter(long score) =\u003e score \u003e= 90 ? \"A\" : score \u003e= 80 ? \"B\" : score \u003e= 70 ? \"C\" : \"F\";\nlong[] scores = [92, 58, 85, 101, 74, -1, 66];\nlong graded = 0, passed = 0, total = 0;\nfor (int i = 0; i \u003c scores.Length; i++)\n{\n    long s = scores[i];\n    if (s \u003c 0) break;\n    if (s \u003e 100) continue;\n    Console.Write($\"{i}: {s} {Letter(s)}\\n\");\n    if (s \u003e= 70) passed++;\n    graded++;\n    total += s;\n}\nConsole.Write($\"graded={graded} passed={passed} total={total}\\n\");\nConsole.Write(passed == graded ? \"true\" : \"false\");\n",
        "py":  "def letter(score): return \"A\" if score \u003e= 90 else \"B\" if score \u003e= 80 else \"C\" if score \u003e= 70 else \"F\"\nscores = [92, 58, 85, 101, 74, -1, 66]\ngraded = passed = total = 0\nfor i, s in enumerate(scores):\n    if s \u003c 0: break\n    if s \u003e 100: continue\n    print(f\"{i}: {s} {letter(s)}\")\n    if s \u003e= 70: passed += 1\n    graded += 1\n    total += s\nprint(f\"graded={graded} passed={passed} total={total}\")\nprint(\"true\" if passed == graded else \"false\", end=\"\")\n"
    },
    "errors/ch2269-range-negative-unsigned":  {
                                                  "title":  "Compile error: a negative bound in an unsigned range",
                                                  "ouro":  "node main\n    UInt64 limit := 3\n    ~[ i : -1..limit ]~\u003e i -\u003e Print\nend\n",
                                                  "errorCode":  "CH2269",
                                                  "errorLine":  3,
                                                  "output":  "main.ouro:3:12: error CH2269: range bound -1 is negative, but the range counts as UInt64\n   |\n 3 |     ~[ i : -1..limit ]~\u003e i -\u003e Print\n   |            ^\n   |\n reason: A range \u0027a..b\u0027 first converts both bounds to one common type, and here that type is UInt64,\n         which holds no negative numbers; -1 would wrap to a huge value and the range would run no\n         pass.\n   help: start at 0 or above, or make both bounds signed: 0..UInt64 3 or -1..3\n\n1 error\n",
                                                  "cpp":  "// C++: for (unsigned long long i = -1; i \u003c limit; i++) wraps -1 to the largest value and silently runs no pass; Ouroboros rejects the range\n",
                                                  "cs":  "// C#: ulong i = -1 does not compile for a constant (error CS0031); Ouroboros reports CH2269 for the same mistake\n",
                                                  "py":  "# Python integers never wrap, so range(-1, 3) simply starts at -1; Ouroboros rejects a negative bound when the range counts as unsigned\n"
                                              },
    "errors/ch2270-binding-named-like-node":  {
                                                  "title":  "Compile error: a binding named like a node",
                                                  "ouro":  "node Letter In[x]\n    x -\u003e Print\nend\n\nnode main\n    Letter := 5\nend\n",
                                                  "errorCode":  "CH2270",
                                                  "errorLine":  6,
                                                  "output":  "main.ouro:6:5: error CH2270: \u0027Letter\u0027 is the name of a node and cannot name a binding\n   |\n 6 |     Letter := 5\n   |     ^^^^^^\n   |\n reason: \u0027Letter\u0027 already stands for the node \u0027Letter\u0027, and a binding, loop name or port with the\n         same spelling would make \u0027-\u003e Letter\u0027 and \u0027Letter -\u003e ...\u0027 read two ways.\n   help: choose a name no node uses: myLetter := ...\n\n1 error\n",
                                                  "cpp":  "// C++: a local variable may hide a function of the same name; Ouroboros rejects a binding named like a node\n",
                                                  "cs":  "// C#: a local variable may share its name with a method; Ouroboros reports CH2270 for a binding named like a node\n",
                                                  "py":  "# Python lets a variable shadow a function name (Letter = 5); Ouroboros rejects a binding named like a node\n"
                                              },
    "guide/collections-growth":  {
                                     "title":  "A list grows past any fixed size",
                                     "ouro":  "node main\n    xs := Int64 List[]\n    ~[i := 0]~[i \u003c 100000]~[i++]~\u003e [xs.Count, i * 2] -\u003c xs.Insert\n    last := xs[xs.Count - 1]\n    [xs.Count, \" \", last, \"\\n\"] -\u003c Print\nend\n",
                                     "output":  "100000 199998\n",
                                     "exit":  0,
                                     "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003clong long\u003e xs;\n    for (long long i = 0; i \u003c 100000; ++i) xs.insert(xs.begin() + xs.size(), i * 2);\n    long long last = xs[xs.size() - 1];\n    std::cout \u003c\u003c xs.size() \u003c\u003c \u0027 \u0027 \u003c\u003c last \u003c\u003c \"\\n\";\n}\n",
                                     "cs":  "var xs = new List\u003clong\u003e();\nfor (long i = 0; i \u003c 100000; i++) xs.Insert(xs.Count, i * 2);\nlong last = xs[xs.Count - 1];\nConsole.Write($\"{xs.Count} {last}\\n\");\n",
                                     "py":  "xs = []\nfor i in range(100000):\n    xs.insert(len(xs), i * 2)\nlast = xs[len(xs) - 1]\nprint(len(xs), last)\n"
    },
    "guide/wire-chain":  {
    "title":  "Wire chain: inputs in, several outputs out",
    "ouro":  "node DivMod In[a, b] Out[quotient, remainder]\n    quotient := a / b\n    remainder := a % b\nend\n\nnode main\n    q := 0\n    r := 0\n    [17, 5] -\u003c DivMod \u003e- [q, r]\n    [\"17/5 = \", q, \" rem \", r, \"\\n\"] -\u003c Print\nend\n",
    "output":  "17/5 = 3 rem 2\n",
    "exit":  0,
    "cpp":  "#include \u003ciostream\u003e\n#include \u003ctuple\u003e\nstd::tuple\u003clong long, long long\u003e DivMod(long long a, long long b) { return {a / b, a % b}; }\nint main() {\n    auto [q, r] = DivMod(17, 5);\n    std::cout \u003c\u003c \"17/5 = \" \u003c\u003c q \u003c\u003c \" rem \" \u003c\u003c r \u003c\u003c \"\\n\";\n}\n",
    "cs":  "var (q, r) = DivMod(17, 5);\nConsole.Write($\"17/5 = {q} rem {r}\\n\");\n\nstatic (long Quotient, long Remainder) DivMod(long a, long b) =\u003e (a / b, a % b);\n",
    "py":  "def div_mod(a, b):\n    return a // b, a % b\n\nq, r = div_mod(17, 5)\nprint(f\"17/5 = {q} rem {r}\")\n"
},
    "errors/ch2217-chain-needs-two-outputs":  {
    "title":  "Compile error: a chain after a node with one output",
    "ouro":  "node Double In[n] Out[twice]\n    twice := n * 2\nend\n\nnode main\n    a := 0\n    b := 0\n    3 -\u003e Double \u003e- [a, b]\nend\n",
    "errorCode":  "CH2217",
    "errorLine":  8,
    "output":  "main.ouro:8:5: error CH2217: a wire chain \u0027\u003e-\u0027 requires multiple outputs from the node\n   |\n 8 |     3 -\u003e Double \u003e- [a, b]\n   |     ^\n   |\n reason: \u0027\u003e-\u0027 splits the outputs of \u0027Double\u0027 into bindings, but \u0027Double\u0027 declares 1 output.\n   help: take one value with a value wire: result := value -\u003e Double\n\n1 error\n",
    "cpp":  "// C++: a function that returns one value cannot be unpacked into two names.\n// auto [a, b] = Double(3);   // error: type \u0027long long\u0027 decomposes into 0 elements\n",
    "cs":  "// C#: a method that returns one value cannot be deconstructed into two names.\n// var (a, b) = Double(3);   // error CS1061: no Deconstruct method\n",
    "py":  "# Python: unpacking one value into two names fails when it runs (TypeError).\n# a, b = double(3)\n"
},
    "guide/conversions-text-format":  {
    "title":  "Text and Format: values as text",
    "ouro":  "node main\n    price := 4.5\n    count := 3\n    label := [\"Items: \", count, \", price \", price] -\u003c Text\n    shown := [price, \"F2\"] -\u003c Format\n    hex := [255, \"X4\"] -\u003c Format\n    padded := [7, \"D3\"] -\u003c Format\n    [label, \" | \", shown, \" | \", hex, \" | \", padded, \"\\n\"] -\u003c Print\nend\n",
    "output":  "Items: 3, price 4.5 | 4.50 | 00FF | 007\n",
    "exit":  0,
    "cpp":  "#include \u003ciomanip\u003e\n#include \u003ciostream\u003e\n#include \u003csstream\u003e\nint main() {\n    double price = 4.5;\n    long long count = 3;\n    std::ostringstream label;\n    label \u003c\u003c \"Items: \" \u003c\u003c count \u003c\u003c \", price \" \u003c\u003c price;\n    std::ostringstream shown, hex, padded;\n    shown \u003c\u003c std::fixed \u003c\u003c std::setprecision(2) \u003c\u003c price;\n    hex \u003c\u003c std::uppercase \u003c\u003c std::hex \u003c\u003c std::setw(4) \u003c\u003c std::setfill(\u00270\u0027) \u003c\u003c 255;\n    padded \u003c\u003c std::setw(3) \u003c\u003c std::setfill(\u00270\u0027) \u003c\u003c 7;\n    std::cout \u003c\u003c label.str() \u003c\u003c \" | \" \u003c\u003c shown.str() \u003c\u003c \" | \" \u003c\u003c hex.str() \u003c\u003c \" | \" \u003c\u003c padded.str() \u003c\u003c \"\\n\";\n}\n",
    "cs":  "double price = 4.5;\nlong count = 3;\nstring label = $\"Items: {count}, price {price}\";\nConsole.Write($\"{label} | {price:F2} | {255:X4} | {7:D3}\\n\");\n",
    "py":  "price = 4.5\ncount = 3\nlabel = f\"Items: {count}, price {price}\"\nprint(f\"{label} | {price:.2f} | {255:04X} | {7:03d}\")\n"
},
    "guide/conversions-casts":  {
    "title":  "Numeric and char casts",
    "ouro":  "node main\n    whole := 7.9 -\u003e Int64\n    wrapped := 300 -\u003e UInt8\n    letter := 65 -\u003e char\n    code := \u0027A\u0027 -\u003e Int64\n    ratio := 7 -\u003e Float64\n    [whole, \" \", wrapped, \" \", letter, \" \", code, \" \", ratio, \"\\n\"] -\u003c Print\nend\n",
    "output":  "7 44 A 65 7\n",
    "exit":  0,
    "cpp":  "#include \u003ccstdint\u003e\n#include \u003ciostream\u003e\nint main() {\n    long long whole = (long long)7.9;\n    std::uint8_t wrapped = (std::uint8_t)300;\n    char letter = (char)65;\n    long long code = \u0027A\u0027;\n    double ratio = 7;\n    std::cout \u003c\u003c whole \u003c\u003c \" \" \u003c\u003c (int)wrapped \u003c\u003c \" \" \u003c\u003c letter \u003c\u003c \" \" \u003c\u003c code \u003c\u003c \" \" \u003c\u003c ratio \u003c\u003c \"\\n\";\n}\n",
    "cs":  "long whole = (long)7.9;\nbyte wrapped = unchecked((byte)300);\nchar letter = (char)65;\nlong code = \u0027A\u0027;\ndouble ratio = 7;\nConsole.Write($\"{whole} {wrapped} {letter} {code} {ratio}\\n\");\n",
    "py":  "whole = int(7.9)\nwrapped = 300 \u0026 0xFF\nletter = chr(65)\ncode = ord(\"A\")\nratio = float(7)\nprint(whole, wrapped, letter, code, f\"{ratio:g}\")\n"
},
    "guide/conversions-parse":  {
    "title":  "Int64.Parse and Int64.TryParse",
    "ouro":  "node main\n    n := \"42\" -\u003e Int64.Parse\n    ok := false\n    v := 0\n    \"4x2\" -\u003e Int64.TryParse \u003e- [ok, v]\n    [n + 1, \" \", ok, \" \", v, \"\\n\"] -\u003c Print\nend\n",
    "output":  "43 false 0\n",
    "exit":  0,
    "cpp":  "#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    long long n = std::stoll(\"42\");\n    bool ok = true;\n    long long v = 0;\n    try {\n        std::size_t used = 0;\n        v = std::stoll(\"4x2\", \u0026used);\n        ok = used == 4;\n    } catch (...) {\n        ok = false;\n    }\n    if (!ok) v = 0;\n    std::cout \u003c\u003c n + 1 \u003c\u003c \" \" \u003c\u003c std::boolalpha \u003c\u003c ok \u003c\u003c \" \" \u003c\u003c v \u003c\u003c \"\\n\";\n}\n",
    "cs":  "long n = long.Parse(\"42\");\nbool ok = long.TryParse(\"4x2\", out long v);\nConsole.Write($\"{n + 1} {ok.ToString().ToLower()} {v}\\n\");\n",
    "py":  "n = int(\"42\")\ntry:\n    v = int(\"4x2\")\n    ok = True\nexcept ValueError:\n    v, ok = 0, False\nprint(n + 1, str(ok).lower(), v)\n"
},
    "errors/ch2276-format-decimal-of-a-float":  {
    "title":  "Compile error: a whole-number format for a float",
    "ouro":  "node main\n    text := [2.5, \"D2\"] -\u003c Format\n    text -\u003e Print\nend\n",
    "errorCode":  "CH2276",
    "errorLine":  2,
    "output":  "main.ouro:2:14: error CH2276: format \"D2\" does not apply to a value of type Float64\n   |\n 2 |     text := [2.5, \"D2\"] -\u003c Format\n   |              ^^^\n   |\n reason: D and X format whole numbers, and F formats any number; a value of type Float64 cannot take\n         \"D2\".\n   help: pass a number of the right kind, or convert it first: [x -\u003e Int64, \"D3\"] -\u003c Format\n\n1 error\n",
    "cpp":  "// C++: nothing is checked: std::cout << std::hex << 2.5 prints 2.5 and the mistake shows only in the output.\n",
    "cs":  "// C#: 2.5.ToString(\"D2\") throws FormatException when it runs.\n",
    "py":  "# Python: f\"{2.5:d}\" raises ValueError when it runs.\n"
},
    "errors/ch2277-convert-text-to-integer":  {
    "title":  "Compile error: a string cannot be cast to an integer",
    "ouro":  "node main\n    n := \"12\" -\u003e Int64\n    n -\u003e Print\nend\n",
    "errorCode":  "CH2277",
    "errorLine":  2,
    "output":  "main.ouro:2:10: error CH2277: cannot convert string to Int64\n   |\n 2 |     n := \"12\" -\u003e Int64\n   |          ^^^^\n   |\n reason: Conversion with \u0027-\u003e Int64\u0027 works between the numeric types and char; string is not one of\n         them or Int64 cannot hold it.\n   help: convert between numbers, or use Text and Int64.Parse for text\n\n1 error\n",
    "cpp":  "// C++: (long long)\"12\" is an error: a string literal is not a number; use std::stoll.\n",
    "cs":  "// C#: (long)\"12\" is error CS0030; use long.Parse(\"12\").\n",
    "py":  "# Python: int(\"12\") parses the text when it runs; Ouroboros keeps a numeric cast and a text parse apart.\n"
},
    "guide/strings-members":  {
    "title":  "String members: Trim, Split, Join, Substring and friends",
    "ouro":  "node main\n    raw := \"  alpha,beta,,gamma  \"\n    trimmed := raw.Trim\n    parts := \",\" -\u003e trimmed.SplitNonEmpty\n    joined := [\"|\", parts] -\u003c Join\n    hasBeta := \"beta\" -\u003e trimmed.Contains\n    head := [0, 5] -\u003c trimmed.Substring\n    gammaAt := \"gamma\" -\u003e trimmed.IndexOf\n    squeezed := [\",,\", \",\"] -\u003c trimmed.Replace\n    firstIsDigit := (trimmed[0]) -\u003e IsDigit\n    [trimmed.Length, \"\\n\", joined, \"\\n\", hasBeta, \"\\n\", head, \"\\n\", gammaAt, \"\\n\", squeezed, \"\\n\", firstIsDigit, \"\\n\"] -\u003c Print\nend\n",
    "output":  "17\nalpha|beta|gamma\ntrue\nalpha\n12\nalpha,beta,gamma\nfalse\n",
    "exit":  0,
    "cpp":  "#include \u003ccctype\u003e\n#include \u003ciostream\u003e\n#include \u003csstream\u003e\n#include \u003cstring\u003e\n#include \u003cvector\u003e\nint main() {\n    std::string raw = \"  alpha,beta,,gamma  \";\n    auto first = raw.find_first_not_of(\u0027 \u0027);\n    auto last = raw.find_last_not_of(\u0027 \u0027);\n    std::string trimmed = raw.substr(first, last - first + 1);\n    std::vector\u003cstd::string\u003e parts;\n    std::stringstream stream(trimmed);\n    for (std::string piece; std::getline(stream, piece, \u0027,\u0027);) {\n        if (!piece.empty()) parts.push_back(piece);\n    }\n    std::string joined;\n    for (size_t i = 0; i \u003c parts.size(); i++) joined += (i ? \"|\" : \"\") + parts[i];\n    bool hasBeta = trimmed.find(\"beta\") != std::string::npos;\n    std::string head = trimmed.substr(0, 5);\n    auto gammaAt = trimmed.find(\"gamma\");\n    std::string squeezed = trimmed;\n    for (size_t at = 0; (at = squeezed.find(\",,\", at)) != std::string::npos; at++) squeezed.replace(at, 2, \",\");\n    bool firstIsDigit = std::isdigit((unsigned char)trimmed[0]) != 0;\n    std::cout \u003c\u003c trimmed.size() \u003c\u003c \"\\n\" \u003c\u003c joined \u003c\u003c \"\\n\" \u003c\u003c std::boolalpha \u003c\u003c hasBeta \u003c\u003c \"\\n\" \u003c\u003c head \u003c\u003c \"\\n\"\n              \u003c\u003c gammaAt \u003c\u003c \"\\n\" \u003c\u003c squeezed \u003c\u003c \"\\n\" \u003c\u003c firstIsDigit \u003c\u003c \"\\n\";\n}",
    "cs":  "string raw = \"  alpha,beta,,gamma  \";\nstring trimmed = raw.Trim();\nstring[] parts = trimmed.Split(\u0027,\u0027, StringSplitOptions.RemoveEmptyEntries);\nstring joined = string.Join(\"|\", parts);\nbool hasBeta = trimmed.Contains(\"beta\");\nstring head = trimmed.Substring(0, 5);\nint gammaAt = trimmed.IndexOf(\"gamma\", StringComparison.Ordinal);\nstring squeezed = trimmed.Replace(\",,\", \",\");\nbool firstIsDigit = char.IsDigit(trimmed[0]);\nConsole.Write($\"{trimmed.Length}\\n{joined}\\n{hasBeta.ToString().ToLower()}\\n{head}\\n{gammaAt}\\n{squeezed}\\n{firstIsDigit.ToString().ToLower()}\\n\");",
    "py":  "raw = \"  alpha,beta,,gamma  \"\ntrimmed = raw.strip()\nparts = [p for p in trimmed.split(\",\") if p]\njoined = \"|\".join(parts)\nhas_beta = \"beta\" in trimmed\nhead = trimmed[0:5]\ngamma_at = trimmed.find(\"gamma\")\nsqueezed = trimmed.replace(\",,\", \",\")\nfirst_is_digit = trimmed[0].isdigit()\nprint(len(trimmed), joined, str(has_beta).lower(), head, gamma_at, squeezed, str(first_is_digit).lower(), sep=\"\\n\")"
},
    "guide/strings-split-words":  {
    "title":  "Split a sentence and find the longest word",
    "ouro":  "node main\n    line := \"the quick brown fox\"\n    words := \" \" -\u003e line.Split\n    longest := \"\"\n    ~[ w : words ]~\u003e longest -[ w.Length \u003e longest.Length \u003c- w ]\n    [words.Count, \" words, longest \", longest, \"\\n\"] -\u003c Print\nend\n",
    "output":  "4 words, longest quick\n",
    "exit":  0,
    "cpp":  "#include \u003ciostream\u003e\n#include \u003csstream\u003e\n#include \u003cstring\u003e\n#include \u003cvector\u003e\nint main() {\n    std::string line = \"the quick brown fox\";\n    std::vector\u003cstd::string\u003e words;\n    std::stringstream stream(line);\n    for (std::string w; std::getline(stream, w, \u0027 \u0027);) words.push_back(w);\n    std::string longest;\n    for (const auto\u0026 w : words) {\n        if (w.size() \u003e longest.size()) longest = w;\n    }\n    std::cout \u003c\u003c words.size() \u003c\u003c \" words, longest \" \u003c\u003c longest \u003c\u003c \"\\n\";\n}",
    "cs":  "string line = \"the quick brown fox\";\nstring[] words = line.Split(\u0027 \u0027);\nstring longest = \"\";\nforeach (string w in words)\n{\n    if (w.Length \u003e longest.Length) longest = w;\n}\nConsole.Write($\"{words.Length} words, longest {longest}\\n\");",
    "py":  "line = \"the quick brown fox\"\nwords = line.split(\" \")\nlongest = \"\"\nfor w in words:\n    if len(w) \u003e len(longest):\n        longest = w\nprint(len(words), \"words, longest\", longest)"
},
    "guide/strings-char-classes":  {
    "title":  "Index a string and test each character",
    "ouro":  "node main\n    text := \"R2-D2 and C-3PO\"\n    letters := 0\n    digits := 0\n    ~[i := 0]~[i \u003c text.Length]~[i++]~\u003e\n        c := text[i]\n        isLetter := c -\u003e IsLetter\n        isDigit := c -\u003e IsDigit\n        letters -[ isLetter \u003c- letters + 1 ]\n        digits -[ isDigit \u003c- digits + 1 ]\n    end\n    [letters, \" letters, \", digits, \" digits\\n\"] -\u003c Print\nend\n",
    "output":  "8 letters, 3 digits\n",
    "exit":  0,
    "cpp":  "#include \u003ccctype\u003e\n#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    std::string text = \"R2-D2 and C-3PO\";\n    int letters = 0, digits = 0;\n    for (unsigned char c : text) {\n        if (std::isalpha(c)) letters++;\n        if (std::isdigit(c)) digits++;\n    }\n    std::cout \u003c\u003c letters \u003c\u003c \" letters, \" \u003c\u003c digits \u003c\u003c \" digits\\n\";\n}",
    "cs":  "string text = \"R2-D2 and C-3PO\";\nint letters = 0, digits = 0;\nforeach (char c in text)\n{\n    if (char.IsLetter(c)) letters++;\n    if (char.IsDigit(c)) digits++;\n}\nConsole.Write($\"{letters} letters, {digits} digits\\n\");",
    "py":  "text = \"R2-D2 and C-3PO\"\nletters = sum(c.isalpha() for c in text)\ndigits = sum(c.isdigit() for c in text)\nprint(f\"{letters} letters, {digits} digits\")"
},
    "errors/ch2279-unknown-string-member":  {
    "title":  "Compile error: a string has no such member",
    "ouro":  "node main\n    name := \"Ada\"\n    shout := name.Shout\n    shout -\u003e Print\nend\n",
    "errorCode":  "CH2279",
    "errorLine":  3,
    "output":  "main.ouro:3:18: error CH2279: a string has no member \u0027Shout\u0027\n   |\n 3 |     shout := name.Shout\n   |                  ^\n   |\n reason: The members of a string are Length, Trim, ToUpper and ToLower (written like fields) and\n         Split, SplitNonEmpty, Contains, IndexOf, Substring, Replace and PadLeft (fed through a\n         wire).\n   help: use one of these members, or build the text with + and compare it with ==\n\n1 error\n",
    "cpp":  "// C++: std::string has no member Shout; error: no member named \u0027Shout\u0027 in \u0027std::string\u0027.\n",
    "cs":  "// C#: error CS1061: \u0027string\u0027 does not contain a definition for \u0027Shout\u0027.\n",
    "py":  "# Python: AttributeError: \u0027str\u0027 object has no attribute \u0027Shout\u0027 when it runs.\n"
},
    "guide/io-console-and-files":  {
    "title":  "Arguments, a line of input and a text file",
    "ouro":  "node main\n    argv := string List[]\n    argv \u003c- Args\n    who := \"world\"\n    who -[ argv.Count \u003e 0 \u003c- argv[0] ]\n    \"Your age? \" -\u003e Print\n    answer := \"\"\n    answer \u003c- ReadLine\n    ok := false\n    age := 0\n    answer -\u003e Int64.TryParse \u003e- [ok, age]\n    tmp := \"\"\n    tmp \u003c- TempDir\n    path := [tmp, \"greeting.txt\"] -\u003c PathJoin\n    first := [\"hello \", who] -\u003c Text\n    second := [\"age \", age] -\u003c Text\n    lines := string List[first, second]\n    [path, lines] -\u003c WriteLines\n    back := path -\u003e ReadLines\n    ~[ line : back ]~\u003e [line, \"\\n\"] -\u003c Print\n    path -\u003e DeleteFile\nend\n",
    "output":  "Your age? hello world\nage 0\n",
    "exit":  0,
    "cpp":  "#include \u003cfilesystem\u003e\n#include \u003cfstream\u003e\n#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main(int argc, char** argv) {\n    std::string who = argc \u003e 1 ? argv[1] : \"world\";\n    std::cout \u003c\u003c \"Your age? \";\n    std::string answer;\n    std::getline(std::cin, answer);\n    long long age = 0;\n    try { age = std::stoll(answer); } catch (...) { age = 0; }\n    auto path = std::filesystem::temp_directory_path() / \"greeting.txt\";\n    {\n        std::ofstream out(path);\n        out \u003c\u003c \"hello \" \u003c\u003c who \u003c\u003c \"\\n\" \u003c\u003c \"age \" \u003c\u003c age \u003c\u003c \"\\n\";\n    }\n    std::ifstream in(path);\n    for (std::string line; std::getline(in, line);) std::cout \u003c\u003c line \u003c\u003c \"\\n\";\n    in.close();\n    std::filesystem::remove(path);\n}",
    "cs":  "string who = args.Length \u003e 0 ? args[0] : \"world\";\nConsole.Write(\"Your age? \");\nstring answer = Console.ReadLine() ?? \"\";\nlong.TryParse(answer, out long age);\nstring path = Path.Combine(Path.GetTempPath(), \"greeting.txt\");\nFile.WriteAllLines(path, new[] { $\"hello {who}\", $\"age {age}\" });\nforeach (string line in File.ReadAllLines(path)) Console.WriteLine(line);\nFile.Delete(path);",
    "py":  "import os, sys, tempfile\nwho = sys.argv[1] if len(sys.argv) \u003e 1 else \"world\"\ntry:\n    answer = input(\"Your age? \")\nexcept EOFError:\n    answer = \"\"\ntry:\n    age = int(answer)\nexcept ValueError:\n    age = 0\npath = os.path.join(tempfile.gettempdir(), \"greeting.txt\")\nwith open(path, \"w\", encoding=\"utf-8\") as f:\n    f.write(f\"hello {who}\\nage {age}\\n\")\nwith open(path, encoding=\"utf-8\") as f:\n    for line in f.read().splitlines():\n        print(line)\nos.remove(path)"
},
    "guide/io-sum-file":  {
    "title":  "Write numbers to a file, read them back and add them up",
    "ouro":  "node main\n    tmp := \"\"\n    tmp \u003c- TempDir\n    path := [tmp, \"numbers.txt\"] -\u003c PathJoin\n    numbers := string List[\"10\", \"20\", \"30\"]\n    [path, numbers] -\u003c WriteLines\n    back := path -\u003e ReadLines\n    total := 0\n    ~[ line : back ]~\u003e\n        n := line -\u003e Int64.Parse\n        total -[ true \u003c- total + n ]\n    end\n    path -\u003e DeleteFile\n    [back.Count, \" lines, sum \", total, \"\\n\"] -\u003c Print\nend\n",
    "output":  "3 lines, sum 60\n",
    "exit":  0,
    "cpp":  "#include \u003cfilesystem\u003e\n#include \u003cfstream\u003e\n#include \u003ciostream\u003e\n#include \u003cstring\u003e\nint main() {\n    auto path = std::filesystem::temp_directory_path() / \"numbers.txt\";\n    {\n        std::ofstream out(path);\n        out \u003c\u003c \"10\\n20\\n30\\n\";\n    }\n    std::ifstream in(path);\n    long long total = 0;\n    int count = 0;\n    for (std::string line; std::getline(in, line);) {\n        total += std::stoll(line);\n        count++;\n    }\n    in.close();\n    std::filesystem::remove(path);\n    std::cout \u003c\u003c count \u003c\u003c \" lines, sum \" \u003c\u003c total \u003c\u003c \"\\n\";\n}",
    "cs":  "string path = Path.Combine(Path.GetTempPath(), \"numbers.txt\");\nFile.WriteAllLines(path, new[] { \"10\", \"20\", \"30\" });\nstring[] back = File.ReadAllLines(path);\nlong total = 0;\nforeach (string line in back) total += long.Parse(line);\nFile.Delete(path);\nConsole.Write($\"{back.Length} lines, sum {total}\\n\");",
    "py":  "import os, tempfile\npath = os.path.join(tempfile.gettempdir(), \"numbers.txt\")\nwith open(path, \"w\", encoding=\"utf-8\") as f:\n    f.write(\"10\\n20\\n30\\n\")\nwith open(path, encoding=\"utf-8\") as f:\n    back = f.read().splitlines()\ntotal = sum(int(line) for line in back)\nos.remove(path)\nprint(f\"{len(back)} lines, sum {total}\")"
},
    "errors/ch2271-node-named-like-readline":  {
    "title":  "Compile error: a node named like a built-in",
    "ouro":  "node ReadLine\n    \"x\\n\" -\u003e Print\nend\n\nnode main\n    \"y\\n\" -\u003e Print\nend\n",
    "errorCode":  "CH2271",
    "errorLine":  1,
    "output":  "main.ouro:1:1: error CH2271: \u0027ReadLine\u0027 is a built-in name and cannot be declared as a node\n   |\n 1 | node ReadLine\n   | ^^^^\n   |\n reason: \u0027ReadLine\u0027 already names a built-in node, conversion or constant that every program can\n         use, so a node declared with that name would hide it.\n   help: rename the node, for example \u0027ReadLine2\u0027, or use the built-in \u0027ReadLine\u0027 as it is\n\n1 error\n",
    "cpp":  "// C++: defining a function named like one already declared in the same scope is error: redefinition.\n",
    "cs":  "// C#: declaring a second method with the same name and signature is error CS0111.\n",
    "py":  "# Python: def readline() simply replaces the earlier name; Ouroboros reserves its built-in names.\n"
},
    "guide/math-nodes":  {
    "title":  "Absolute value, smaller, larger and clamped to a range",
    "ouro":  "node main\n    a := -7 -\u003e Abs\n    smaller := [3, 9] -\u003c Min\n    larger := [3.5, 2.0] -\u003c Max\n    inRange := [15, 0, 10] -\u003c Clamp\n    [a, \" \", smaller, \" \", larger, \" \", inRange, \"\\n\"] -\u003c Print\nend\n",
    "output":  "7 3 3.5 10\n",
    "exit":  0,
    "cpp":  "#include \u003calgorithm\u003e\n#include \u003ccmath\u003e\n#include \u003ciostream\u003e\nint main() {\n    long long a = std::llabs(-7);\n    long long smaller = std::min(3LL, 9LL);\n    double larger = std::max(3.5, 2.0);\n    long long inRange = std::clamp(15LL, 0LL, 10LL);\n    std::cout \u003c\u003c a \u003c\u003c \" \" \u003c\u003c smaller \u003c\u003c \" \" \u003c\u003c larger \u003c\u003c \" \" \u003c\u003c inRange \u003c\u003c \"\\n\";\n}",
    "cs":  "long a = Math.Abs(-7);\nlong smaller = Math.Min(3, 9);\ndouble larger = Math.Max(3.5, 2.0);\nlong inRange = Math.Clamp(15, 0, 10);\nConsole.Write($\"{a} {smaller} {larger} {inRange}\\n\");",
    "py":  "a = abs(-7)\nsmaller = min(3, 9)\nlarger = max(3.5, 2.0)\nin_range = max(0, min(15, 10))\nprint(a, smaller, larger, in_range)"
},
    "guide/math-rounding":  {
    "title":  "Square root, floor, ceiling and rounding",
    "ouro":  "node main\n    root := 2.0 -\u003e Sqrt\n    down := -2.5 -\u003e Floor\n    up := 2.1 -\u003e Ceil\n    nearest := 2.5 -\u003e Round\n    [root, \" \", down, \" \", up, \" \", nearest, \"\\n\"] -\u003c Print\nend\n",
    "output":  "1.4142135623730951 -3 3 3\n",
    "exit":  0,
    "cpp":  "#include \u003ccmath\u003e\n#include \u003ciostream\u003e\nint main() {\n    double root = std::sqrt(2.0);\n    double down = std::floor(-2.5);\n    double up = std::ceil(2.1);\n    double nearest = std::round(2.5);\n    std::cout \u003c\u003c root \u003c\u003c \" \" \u003c\u003c down \u003c\u003c \" \" \u003c\u003c up \u003c\u003c \" \" \u003c\u003c nearest \u003c\u003c \"\\n\";\n}",
    "cs":  "double root = Math.Sqrt(2.0);\ndouble down = Math.Floor(-2.5);\ndouble up = Math.Ceiling(2.1);\ndouble nearest = Math.Round(2.5, MidpointRounding.AwayFromZero);\nConsole.Write($\"{root} {down} {up} {nearest}\\n\");",
    "py":  "import math\nroot = math.sqrt(2.0)\ndown = math.floor(-2.5)\nup = math.ceil(2.1)\nnearest = math.floor(2.5 + 0.5)\nprint(root, down, up, nearest)"
},
    "guide/math-circle-area":  {
    "title":  "The constant Pi in a node",
    "ouro":  "node Area In[Float64 radius] Out[Float64 area]\n    area := Pi * radius * radius\nend\n\nnode main\n    a := 10.0 -\u003e Area\n    [a, \"\\n\"] -\u003c Print\nend\n",
    "output":  "314.1592653589793\n",
    "exit":  0,
    "cpp":  "#include \u003ccmath\u003e\n#include \u003ciostream\u003e\ndouble area(double radius) { return M_PI * radius * radius; }\nint main() {\n    std::cout \u003c\u003c area(10.0) \u003c\u003c \"\\n\";\n}",
    "cs":  "static double Area(double radius) =\u003e Math.PI * radius * radius;\nConsole.Write($\"{Area(10.0)}\\n\");",
    "py":  "import math\ndef area(radius):\n    return math.pi * radius * radius\nprint(area(10.0))"
},
    "errors/ch2284-min-of-mixed-types":  {
    "title":  "Compile error: a math node given values of two types",
    "ouro":  "node main\n    r := [1, 2.5] -\u003c Min\n    r -\u003e Print\nend\n",
    "errorCode":  "CH2284",
    "errorLine":  2,
    "output":  "main.ouro:2:14: error CH2284: \u0027Min\u0027 takes values of one type, but gets Int64 and Float64\n   |\n 2 |     r := [1, 2.5] -\u003c Min\n   |              ^^^\n   |\n reason: Min returns one of its inputs, so every input has the same numeric type; Int64 and Float64\n         differ, and a bare literal does not change to the type of the other values.\n   help: convert one value so the types agree: [x, 3 -\u003e Int64] -\u003c Min\n\n1 error\n",
    "cpp":  "// C++: std::min(1, 2.5) does not compile: the two arguments must have the same type.\n",
    "cs":  "// C#: Math.Min(1, 2.5) converts the integer to double silently; Ouroboros asks for the conversion.\n",
    "py":  "# Python: min(1, 2.5) compares an int and a float without complaint.\n"
},
    "errors/ch2285-binding-named-pi":  {
    "title":  "Compile error: a binding named like the constant Pi",
    "ouro":  "node main\n    Pi := 3\n    Pi -\u003e Print\nend\n",
    "errorCode":  "CH2285",
    "errorLine":  2,
    "output":  "main.ouro:2:5: error CH2285: \u0027Pi\u0027 is the constant 3.14159... and cannot name a binding\n   |\n 2 |     Pi := 3\n   |     ^^\n   |\n reason: \u0027Pi\u0027 already stands for the built-in Float64 constant, and a binding with the same spelling\n         would hide it.\n   help: choose another name, for example pi or circlePi\n\n1 error\n",
    "cpp":  "// C++: a local named like a macro or constant is allowed and hides it.\n",
    "cs":  "// C#: a local named Pi is allowed and hides a field of that name.\n",
    "py":  "# Python: pi = 3 replaces math.pi silently; Ouroboros reserves the name Pi.\n"
},
    "errors/ch2286-min-with-one-value":  {
    "title":  "Compile error: a math node given too few values",
    "ouro":  "node main\n    r := 5 -\u003e Min\n    r -\u003e Print\nend\n",
    "errorCode":  "CH2286",
    "errorLine":  2,
    "output":  "main.ouro:2:10: error CH2286: \u0027Min\u0027 needs 2 values, but 1 was supplied\n   |\n 2 |     r := 5 -\u003e Min\n   |          ^\n   |\n reason: Min has no answer until all 2 of its inputs have a value.\n   help: list both values: [3, 9] -\u003c Min\n\n1 error\n",
    "cpp":  "// C++: std::min(5) is error: no matching function for call.\n",
    "cs":  "// C#: Math.Min(5) is error CS7036: no argument given for the second parameter.\n",
    "py":  "# Python: min(5) is TypeError: \u0027int\u0027 object is not iterable.\n"
},
    "guide/nested-lists":  {
    "title":  "A list of lists: a grid",
    "ouro":  "node main\n    grid := Int64 List[Int64 List[1, 2, 3], Int64 List[4, 5, 6]]\n    same := Int64 List[List[1, 2, 3], List[4, 5, 6]]\n    grid[1][2] = 60\n    [grid[0][1], \" \", grid[1][2], \" \", same[1][2], \"\\n\"] -\u003c Print\n    [grid.Count, \" \", grid[1].Count, \"\\n\"] -\u003c Print\n    grid -\u003e Print\nend\n",
    "output":  "2 60 6\n2 3\nIndex 0 [Index 0 [1]\nIndex 1 [2]\nIndex 2 [3]\n]\nIndex 1 [Index 0 [4]\nIndex 1 [5]\nIndex 2 [60]\n]\n",
    "exit":  0,
    "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003cstd::vector\u003clong long\u003e\u003e grid{{1, 2, 3}, {4, 5, 6}};\n    std::vector\u003cstd::vector\u003clong long\u003e\u003e same{{1, 2, 3}, {4, 5, 6}};\n    grid[1][2] = 60;\n    std::cout \u003c\u003c grid[0][1] \u003c\u003c \" \" \u003c\u003c grid[1][2] \u003c\u003c \" \" \u003c\u003c same[1][2] \u003c\u003c \"\\n\";\n    std::cout \u003c\u003c grid.size() \u003c\u003c \" \" \u003c\u003c grid[1].size() \u003c\u003c \"\\n\";\n    for (size_t i = 0; i \u003c grid.size(); i++) {\n        std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\";\n        for (size_t j = 0; j \u003c grid[i].size(); j++) std::cout \u003c\u003c \"Index \" \u003c\u003c j \u003c\u003c \" [\" \u003c\u003c grid[i][j] \u003c\u003c \"]\\n\";\n        std::cout \u003c\u003c \"]\\n\";\n    }\n}",
    "cs":  "var grid = new List\u003cList\u003clong\u003e\u003e { new() { 1, 2, 3 }, new() { 4, 5, 6 } };\nvar same = new List\u003cList\u003clong\u003e\u003e { new() { 1, 2, 3 }, new() { 4, 5, 6 } };\ngrid[1][2] = 60;\nConsole.WriteLine($\"{grid[0][1]} {grid[1][2]} {same[1][2]}\");\nConsole.WriteLine($\"{grid.Count} {grid[1].Count}\");\nfor (var i = 0; i \u003c grid.Count; i++)\n{\n    Console.Write($\"Index {i} [\");\n    for (var j = 0; j \u003c grid[i].Count; j++) Console.WriteLine($\"Index {j} [{grid[i][j]}]\");\n    Console.WriteLine(\"]\");\n}",
    "py":  "grid = [[1, 2, 3], [4, 5, 6]]\nsame = [[1, 2, 3], [4, 5, 6]]\ngrid[1][2] = 60\nprint(grid[0][1], grid[1][2], same[1][2])\nprint(len(grid), len(grid[1]))\nfor i, row in enumerate(grid):\n    print(f\"Index {i} [\", end=\"\")\n    for j, v in enumerate(row):\n        print(f\"Index {j} [{v}]\")\n    print(\"]\")"
},
    "guide/nested-lists-rows":  {
    "title":  "Rows are values: build a table, copy it, total it",
    "ouro":  "node main\n    table := Int64 List[List]\n    ~[i := 0]~[i \u003c 3]~[i++]~\u003e\n        row := Int64 List[]\n        ~[j := 0]~[j \u003c 3]~[j++]~\u003e\n            [row.Count, (i + 1) * (j + 1)] -\u003c row.Insert\n        end\n        [table.Count, row] -\u003c table.Insert\n    end\n    copy := table\n    copy[0][0] = 99\n    total := 0\n    ~[ row : table ]~\u003e\n        total = total + row.Sum\n    end\n    [table[2][2], \" \", table[0][0], \" \", copy[0][0], \" \", total, \"\\n\"] -\u003c Print\nend\n",
    "output":  "9 1 99 36\n",
    "exit":  0,
    "cpp":  "#include \u003ciostream\u003e\n#include \u003cnumeric\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003cstd::vector\u003clong long\u003e\u003e table;\n    for (int i = 0; i \u003c 3; i++) {\n        std::vector\u003clong long\u003e row;\n        for (int j = 0; j \u003c 3; j++) row.push_back((i + 1) * (j + 1));\n        table.push_back(row);\n    }\n    auto copy = table;\n    copy[0][0] = 99;\n    long long total = 0;\n    for (auto\u0026 row : table) total += std::accumulate(row.begin(), row.end(), 0LL);\n    std::cout \u003c\u003c table[2][2] \u003c\u003c \" \" \u003c\u003c table[0][0] \u003c\u003c \" \" \u003c\u003c copy[0][0] \u003c\u003c \" \" \u003c\u003c total \u003c\u003c \"\\n\";\n}",
    "cs":  "var table = new List\u003cList\u003clong\u003e\u003e();\nfor (var i = 0; i \u003c 3; i++)\n{\n    var row = new List\u003clong\u003e();\n    for (var j = 0; j \u003c 3; j++) row.Add((i + 1) * (j + 1));\n    table.Add(row);\n}\nvar copy = table.Select(r =\u003e new List\u003clong\u003e(r)).ToList();\ncopy[0][0] = 99;\nvar total = table.Sum(r =\u003e r.Sum());\nConsole.WriteLine($\"{table[2][2]} {table[0][0]} {copy[0][0]} {total}\");",
    "py":  "table = [[(i + 1) * (j + 1) for j in range(3)] for i in range(3)]\ncopy = [row[:] for row in table]\ncopy[0][0] = 99\ntotal = sum(sum(row) for row in table)\nprint(table[2][2], table[0][0], copy[0][0], total)"
},
    "errors/ch2318-list-is-a-reserved-name":  {
    "title":  "Compile error: List is reserved",
    "ouro":  "node main\n    List := 1\n    List -\u003e Print\nend\n",
    "errorCode":  "CH2318",
    "errorLine":  2,
    "output":  "main.ouro:2:5: error CH2318: \u0027List\u0027 is the list keyword and cannot name a binding\n   |\n 2 |     List := 1\n   |     ^^^^\n   |\n reason: \u0027List\u0027 is written in list types and literals such as Int64 List[List[1, 2]], so a binding\n         with the same spelling would be read as a list.\n   help: choose another name, for example rows or items\n\n1 error\n",
    "cpp":  "// C++: a variable named List is allowed, but it hides nothing; Ouroboros keeps List for list types and rows.\n",
    "cs":  "// C#: a local named List is allowed and hides the type name List\u003cT\u003e only in generic-free code.\n",
    "py":  "# Python: list = 1 shadows the built-in silently; Ouroboros reserves the name List.\n"
},
    "errors/ch1161-row-shorthand-outside-a-list":  {
    "title":  "Compile error: List[...] outside a list literal",
    "ouro":  "node main\n    row := List[1, 2, 3]\n    row -\u003e Print\nend\n",
    "errorCode":  "CH1161",
    "errorLine":  2,
    "output":  "main.ouro:2:12: error CH1161: a \u0027List[...]\u0027 row needs the element type of the list it is in\n   |\n 2 |     row := List[1, 2, 3]\n   |            ^^^^\n   |\n reason: The short form List[1, 2] takes its element type from the list literal around it, so it is\n         written only as an element of a list literal such as Int64 List[List[1, 2], List[3, 4]].\n   help: give the type here: Int64 List[1, 2]\n\n1 error\n",
    "cpp":  "// C++: std::vector{1, 2, 3} deduces its type; Ouroboros needs Int64 List[1, 2, 3] outside a list literal.\n",
    "cs":  "// C#: new List\u003clong\u003e { 1, 2, 3 } names the element type; Ouroboros does too, outside a list literal.\n",
    "py":  "# Python: [1, 2, 3] needs no type; Ouroboros writes Int64 List[1, 2, 3] outside a list literal.\n\n"
},
    "guide/maps-and-sets":  {
    "title":  "A map: stock by name",
    "ouro":  "node main\n    stock := string Int64 Map[\"bolt\" : 40, \"nut\" : 25]\n    stock[\"washer\"] = 100\n    stock[\"bolt\"] = stock[\"bolt\"] - 5\n    [stock[\"bolt\"], \" \", stock.Count, \"\\n\"] -\u003c Print\n    has := \"nut\" -\u003e stock.ContainsKey\n    rivets := \"rivet\" -\u003e stock.TryGet\n    [has, \" \", rivets ?? 0, \"\\n\"] -\u003c Print\n    stock -\u003e Print\nend\n",
    "output":  "35 3\ntrue 0\nKey bolt [35]\nKey nut [25]\nKey washer [100]\n",
    "exit":  0,
    "cpp":  "#include \u003ciostream\u003e\n#include \u003cmap\u003e\n#include \u003cstring\u003e\nint main() {\n    std::map\u003cstd::string, long long\u003e stock{{\"bolt\", 40}, {\"nut\", 25}};\n    stock[\"washer\"] = 100;\n    stock[\"bolt\"] = stock[\"bolt\"] - 5;\n    std::cout \u003c\u003c stock[\"bolt\"] \u003c\u003c \" \" \u003c\u003c stock.size() \u003c\u003c \"\\n\";\n    bool has = stock.count(\"nut\") \u003e 0;\n    auto it = stock.find(\"rivet\");\n    std::cout \u003c\u003c has \u003c\u003c \" \" \u003c\u003c (it == stock.end() ? 0 : it-\u003esecond) \u003c\u003c \"\\n\";\n    for (auto\u0026 [k, v] : stock) std::cout \u003c\u003c \"Key \" \u003c\u003c k \u003c\u003c \" [\" \u003c\u003c v \u003c\u003c \"]\\n\";\n}",
    "cs":  "var stock = new Dictionary\u003cstring, long\u003e { [\"bolt\"] = 40, [\"nut\"] = 25 };\nstock[\"washer\"] = 100;\nstock[\"bolt\"] = stock[\"bolt\"] - 5;\nConsole.WriteLine($\"{stock[\"bolt\"]} {stock.Count}\");\nbool has = stock.ContainsKey(\"nut\");\nlong rivets = stock.TryGetValue(\"rivet\", out var r) ? r : 0;\nConsole.WriteLine($\"{has} {rivets}\");\nforeach (var (k, v) in stock) Console.WriteLine($\"Key {k} [{v}]\");",
    "py":  "stock = {\"bolt\": 40, \"nut\": 25}\nstock[\"washer\"] = 100\nstock[\"bolt\"] = stock[\"bolt\"] - 5\nprint(stock[\"bolt\"], len(stock))\nhas = \"nut\" in stock\nrivets = stock.get(\"rivet\", 0)\nprint(has, rivets)\nfor k, v in stock.items():\n    print(f\"Key {k} [{v}]\")"
},
    "guide/maps-loops":  {
    "title":  "Count words with a map, then list them",
    "ouro":  "node main\n    words := string List[\"to\", \"be\", \"or\", \"not\", \"to\", \"be\"]\n    counts := string Int64 Map[]\n    ~[ w : words ]~\u003e\n        n := w -\u003e counts.TryGet\n        counts[w] = (n ?? 0) + 1\n    end\n    ~[ word, times : counts ]~\u003e [word, \"=\", times, \" \"] -\u003c Print\n    \"\\n\" -\u003e Print\n    names := counts.Keys\n    names.Sort\n    names -\u003e Print\nend\n",
    "output":  "to=2 be=2 or=1 not=1 \nIndex 0 [be]\nIndex 1 [not]\nIndex 2 [or]\nIndex 3 [to]\n",
    "exit":  0,
    "cpp":  "#include \u003calgorithm\u003e\n#include \u003ciostream\u003e\n#include \u003cmap\u003e\n#include \u003cstring\u003e\n#include \u003cvector\u003e\nint main() {\n    std::vector\u003cstd::string\u003e words{\"to\", \"be\", \"or\", \"not\", \"to\", \"be\"};\n    std::vector\u003cstd::string\u003e order;\n    std::map\u003cstd::string, long long\u003e counts;\n    for (auto\u0026 w : words) {\n        if (!counts.count(w)) order.push_back(w);\n        counts[w] = counts[w] + 1;\n    }\n    for (auto\u0026 w : order) std::cout \u003c\u003c w \u003c\u003c \"=\" \u003c\u003c counts[w] \u003c\u003c \" \";\n    std::cout \u003c\u003c \"\\n\";\n    std::sort(order.begin(), order.end());\n    for (size_t i = 0; i \u003c order.size(); i++) std::cout \u003c\u003c \"Index \" \u003c\u003c i \u003c\u003c \" [\" \u003c\u003c order[i] \u003c\u003c \"]\\n\";\n}",
    "cs":  "var words = new List\u003cstring\u003e { \"to\", \"be\", \"or\", \"not\", \"to\", \"be\" };\nvar counts = new Dictionary\u003cstring, long\u003e();\nforeach (var w in words)\n    counts[w] = (counts.TryGetValue(w, out var n) ? n : 0) + 1;\nforeach (var (word, times) in counts) Console.Write($\"{word}={times} \");\nConsole.WriteLine();\nvar names = counts.Keys.ToList();\nnames.Sort(StringComparer.Ordinal);\nfor (int i = 0; i \u003c names.Count; i++) Console.WriteLine($\"Index {i} [{names[i]}]\");",
    "py":  "words = [\"to\", \"be\", \"or\", \"not\", \"to\", \"be\"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nfor word, times in counts.items():\n    print(f\"{word}={times}\", end=\" \")\nprint()\nfor i, name in enumerate(sorted(counts)):\n    print(f\"Index {i} [{name}]\")"
},
    "guide/sets-membership":  {
    "title":  "A set: distinct values, test and remove",
    "ouro":  "node main\n    seen := Int64 Set[]\n    data := Int64 List[3, 1, 3, 2, 1]\n    ~[ x : data ]~\u003e x -\u003e seen.Add\n    [seen.Count, \"\\n\"] -\u003c Print\n    2 -\u003e seen.Remove\n    has := 2 -\u003e seen.Contains\n    [has, \"\\n\"] -\u003c Print\n    seen -\u003e Print\nend\n",
    "output":  "3\nfalse\nItem [3]\nItem [1]\n",
    "exit":  0,
    "cpp":  "#include \u003ciostream\u003e\n#include \u003cvector\u003e\n#include \u003calgorithm\u003e\nint main() {\n    std::vector\u003clong long\u003e seen;\n    for (long long x : {3, 1, 3, 2, 1})\n        if (std::find(seen.begin(), seen.end(), x) == seen.end()) seen.push_back(x);\n    std::cout \u003c\u003c seen.size() \u003c\u003c \"\\n\";\n    seen.erase(std::remove(seen.begin(), seen.end(), 2), seen.end());\n    bool has = std::find(seen.begin(), seen.end(), 2) != seen.end();\n    std::cout \u003c\u003c has \u003c\u003c \"\\n\";\n    for (long long x : seen) std::cout \u003c\u003c \"Item [\" \u003c\u003c x \u003c\u003c \"]\\n\";\n}",
    "cs":  "var seen = new List\u003clong\u003e();\nforeach (var x in new long[] { 3, 1, 3, 2, 1 })\n    if (!seen.Contains(x)) seen.Add(x);\nConsole.WriteLine(seen.Count);\nseen.Remove(2);\nConsole.WriteLine(seen.Contains(2));\nforeach (var x in seen) Console.WriteLine($\"Item [{x}]\");",
    "py":  "seen = {}\nfor x in [3, 1, 3, 2, 1]:\n    seen[x] = True\nprint(len(seen))\nseen.pop(2, None)\nprint(2 in seen)\nfor x in seen:\n    print(f\"Item [{x}]\")"
},
    "errors/ch1162-map-entry-without-a-colon":  {
    "title":  "Compile error: a map entry needs a colon",
    "ouro":  "node main\n    m := string Int64 Map[\"a\" 1]\nend\n",
    "errorCode":  "CH1162",
    "errorLine":  2,
    "output":  "main.ouro:2:31: error CH1162: a map entry is written key : value\n   |\n 2 |     m := string Int64 Map[\"a\" 1]\n   |                               ^\n   |\n reason: Every entry of a map literal pairs a key with a value, and the colon between them is how\n         the two are told apart.\n   help: write the pair with a colon: string Int64 Map[\"bolt\" : 40]\n\n1 error\n",
    "cpp":  "// C++: {{\"a\", 1}} pairs each key with its value; Ouroboros writes key : value.\n",
    "cs":  "// C#: [\"a\"] = 1 or {\"a\", 1}; Ouroboros writes key : value.\n",
    "py":  "# Python: {\"a\": 1}; Ouroboros writes key : value.\n\n"
},
    "errors/ch2319-map-key-of-a-float":  {
    "title":  "Compile error: a float cannot be a map key",
    "ouro":  "node main\n    m := Float64 string Map[]\nend\n",
    "errorCode":  "CH2319",
    "errorLine":  2,
    "output":  "main.ouro:2:10: error CH2319: \u0027Float64\u0027 cannot be a map key\n   |\n 2 |     m := Float64 string Map[]\n   |          ^^^^^^^\n   |\n reason: Map keys are compared for equality, so they are an integer type, bool, char or string; a\n         float, a struct, a list or another collection has no key equality.\n   help: use a key of an integer type, bool, char or string: string Int64 Map[]\n\n1 error\n",
    "cpp":  "// C++: std::map\u003cdouble, std::string\u003e compiles; Ouroboros keys are integers, bool, char or string.\n",
    "cs":  "// C#: Dictionary\u003cdouble, string\u003e compiles; Ouroboros keys are integers, bool, char or string.\n",
    "py":  "# Python: {1.5: \u0027x\u0027} works; Ouroboros keys are integers, bool, char or string.\n\n"
},
    "errors/ch2321-remove-with-a-value":  {
    "title":  "Compile error: Remove gives no value",
    "ouro":  "node main\n    m := string Int64 Map[\"a\" : 1]\n    x := \"a\" -\u003e m.Remove\nend\n",
    "errorCode":  "CH2321",
    "errorLine":  3,
    "output":  "main.ouro:3:10: error CH2321: \u0027Remove\u0027 changes the map and gives no value\n   |\n 3 |     x := \"a\" -\u003e m.Remove\n   |          ^^^\n   |\n reason: A member of a map or set takes the value it works on through a wire, or is read like Count,\n         and this use does neither.\n   help: write it as a statement: x -\u003e m.Remove\n\n1 error\n",
    "cpp":  "// C++: erase returns a count; Ouroboros Remove is a statement.\n",
    "cs":  "// C#: Remove returns a bool; Ouroboros Remove is a statement (test with ContainsKey first).\n",
    "py":  "# Python: pop returns the value; Ouroboros Remove is a statement.\n\n"
},
    "errors/ch2322-key-written-twice":  {
    "title":  "Compile error: the same key twice in a literal",
    "ouro":  "node main\n    m := string Int64 Map[\"a\" : 1, \"a\" : 2]\nend\n",
    "errorCode":  "CH2322",
    "errorLine":  2,
    "output":  "main.ouro:2:36: error CH2322: the key \"a\" is written twice in the literal\n   |\n 2 |     m := string Int64 Map[\"a\" : 1, \"a\" : 2]\n   |                                    ^^^\n   |\n reason: A map holds each key once, so a literal with the same key twice has no single meaning.\n   help: remove one of them, or assign the later value after the literal: m[key] = value\n\n1 error\n",
    "cpp":  "// C++: the second pair is silently ignored; Ouroboros refuses the repeated key.\n",
    "cs":  "// C#: a collection initializer throws at run time; Ouroboros refuses it at compile time.\n",
    "py":  "# Python: the later value wins silently; Ouroboros refuses the repeated key.\n\n"
}
};
