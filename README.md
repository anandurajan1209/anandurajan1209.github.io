# Anandu Rajan · FPGA and embedded systems

[Open the portfolio](https://anandurajan1209.github.io/) · [Download the résumé](Anandu_Rajan_Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/anandu-rajan-12i2005)

This static portfolio brings together my FPGA, digital arithmetic and embedded systems projects. The animated background follows the RTL-to-GDSII design flow. The project waveforms are illustrations. Check the individual repositories for reproducible simulations.

## Project sources

| Project | What to inspect |
| --- | --- |
| [Matrix multiplier](https://github.com/anandurajan1209/MAC-MODULE) | Switch input, matrix addressing and pipelined dot products |
| [Arithmetic units](https://github.com/anandurajan1209/verilog-vivado) | Carry networks, signed multiplication and unsigned comparisons |
| [8051 motor control](https://github.com/anandurajan1209/Dc-motor-interfacing-using-8051-microcontroller) | Proteus circuit and Timer0 firmware |
| [FPGA Tic-Tac-Toe](https://github.com/anandurajan1209/Tic-Tac-Toe-using-FPGA) | Presentation and demo |
| [Decimal counter](https://github.com/anandurajan1209/COUNTER_FPGA_1_to10) | Clock enable, button filtering and display multiplexing |

## Preview locally

Run the following command from the repository root with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). No package installation or build step is required.

## Maintain the site

- Edit project text, links and social metadata in [index.html](index.html).
- Update the layout in [lab.css](lab.css), [bench.css](bench.css) and [flow.css](flow.css).
- See [lab.js](lab.js) and [silicon.js](silicon.js) for interaction and animation. Check the pause button, reduced motion, mobile menu and keyboard navigation after changes.
- Keep the local fonts with their [Inter](inter-license.txt), [Space Grotesk](space-license.txt) and [JetBrains Mono](mono-license.txt) license files.

GitHub Pages publishes the root of `main`. Review the résumé and other files for public sharing before committing. After deployment, test the live links and PDF download.
