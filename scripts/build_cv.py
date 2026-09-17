"""Build the downloadable CV from verified portfolio facts."""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "Gideon_Ehijene_Eseosa_CV.pdf"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)

INK = colors.HexColor("#252620")
MUTED = colors.HexColor("#5d615b")
ACCENT = colors.HexColor("#99563d")
LINE = colors.HexColor("#d3d0c6")

styles = {
    "name": ParagraphStyle("name", fontName="Times-Roman", fontSize=27, leading=29, textColor=INK, spaceAfter=3),
    "role": ParagraphStyle("role", fontName="Helvetica", fontSize=10.5, leading=14, textColor=ACCENT, spaceAfter=7),
    "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=8.2, leading=12, textColor=MUTED),
    "section": ParagraphStyle("section", fontName="Helvetica-Bold", fontSize=8, leading=11, textColor=ACCENT, spaceBefore=13, spaceAfter=6),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=8.7, leading=12.5, textColor=INK),
    "muted": ParagraphStyle("muted", fontName="Helvetica", fontSize=8.4, leading=12, textColor=MUTED),
    "entry": ParagraphStyle("entry", fontName="Helvetica-Bold", fontSize=9.2, leading=12.5, textColor=INK),
    "date": ParagraphStyle("date", fontName="Helvetica", fontSize=8, leading=12, textColor=MUTED, alignment=2),
}


def p(text: str, style: str = "body") -> Paragraph:
    return Paragraph(text, styles[style])


def section(title: str):
    return [p(title.upper(), "section"), HRFlowable(width="100%", thickness=0.55, color=LINE, spaceAfter=7)]


def entry(title: str, date: str, sub: str, description: str):
    row = Table([[p(title, "entry"), p(date, "date")]], colWidths=[132 * mm, 40 * mm])
    row.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
    return KeepTogether([row, p(sub, "muted"), Spacer(1, 2), p(description), Spacer(1, 8)])


story = [
    p("Gideon Ehijene Eseosa", "name"),
    p("Graduate Software Engineer &amp; Full-Stack Developer", "role"),
    p("Lagos, Nigeria  |  +234 708 693 9758  |  <link href='mailto:gideoneseosa@gmail.com' color='#5d615b'>gideoneseosa@gmail.com</link>", "contact"),
    p("<link href='https://github.com/GideonEse' color='#5d615b'>github.com/GideonEse</link>  |  <link href='https://linkedin.com/in/gideon-ehijene-a39573373' color='#5d615b'>linkedin.com/in/gideon-ehijene-a39573373</link>", "contact"),
    Spacer(1, 7),
]

story += section("Profile")
story.append(p("Computer Science and Mathematics graduate building web applications and APIs with JavaScript, TypeScript, React, Next.js, Node.js, Express and PostgreSQL. Currently working across software development and ICT support at SAHCO. Open to graduate and junior software or ICT support roles; remote, hybrid and onsite work; relocation within Nigeria or internationally."))

story += section("Technical practice")
story.append(p("<b>Frontend:</b> JavaScript, TypeScript, React, Next.js, Vite  &nbsp;&nbsp; <b>Backend:</b> Node.js, Express, REST APIs"))
story.append(p("<b>Data:</b> SQL, PostgreSQL, MongoDB  &nbsp;&nbsp; <b>Tools:</b> Git, GitHub, Postman, Figma"))

story += section("Experience")
story.append(entry("SAHCO", "Apr 2026-Present", "Software Developer / ICT Support - NYSC", "REST API-related work connected to an internal Medical Clinic platform, alongside Windows and device troubleshooting, end-user support, LAN/Wi-Fi, routers and switches, network cabling and printers."))
story.append(entry("Libra Motors Ltd", "Jul-Sep 2024", "Software Development Intern", "Software development internship with exposure to C# and JavaScript."))
story.append(entry("Afriteq Academy", "Summers 2021-2023", "Summer Engineering Bootcamp Instructor", "Instructed learners during summer engineering bootcamps."))

story += section("Selected projects")
story.append(entry("IMASE AGRO Global", "Full-stack", "React, Vite, Node.js, Express, PostgreSQL", "Agricultural marketplace with customer and admin flows. The source includes an order transaction with stock locking and rollback."))
story.append(entry("Kynexa", "Team project", "React, Vite, CSS", "Collaborative event-platform frontend prototype. Contributed the initial scaffold, landing page, navigation and routing logic, plus account and forgot-password work."))
story.append(entry("Smart Attendance", "Academic", "Next.js, TypeScript, face-api.js", "Academic attendance prototype with lecturer/student workflows, subject and session management, and a browser-based facial recognition experiment. Local/browser persistence; not a production biometric platform."))

story += section("Education & certifications")
story.append(p("<b>B.Sc. Computer Science and Mathematics</b> - Crawford University, 2021-2025"))
story.append(p("<b>AI Fluency: Framework &amp; Foundations</b> - Anthropic, 2026"))
story.append(p("<b>Master Web &amp; Mobile Design: Figma, UI/UX Essentials</b> - Udemy, 2025"))

doc = SimpleDocTemplate(str(OUTPUT), pagesize=A4, rightMargin=19 * mm, leftMargin=19 * mm, topMargin=17 * mm, bottomMargin=16 * mm, title="Gideon Ehijene Eseosa - CV", author="Gideon Ehijene Eseosa")
doc.build(story)
print(OUTPUT)

