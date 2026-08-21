"""ReportLab fallback implementing the tiny WeasyPrint surface used by the GEO renderer."""

from __future__ import annotations

import re
from pathlib import Path

from lxml import html as lxml_html
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


def _clean(value: str) -> str:
    value = value.replace("\u2011", "-").replace("\u2013", "-").replace("\u2014", "-")
    value = re.sub(r"\s+", " ", value).strip()
    return value


def _text(node) -> str:
    return _clean(" ".join(node.itertext()))


class HTML:
    def __init__(self, string: str, base_url: str | None = None):
        self.string = string
        self.base_url = base_url

    def write_pdf(self, target: str) -> None:
        root = lxml_html.fromstring(self.string)
        title = _text(root.xpath("//h1")[0]) if root.xpath("//h1") else "GEO 页面设计方案"
        output = Path(target)
        output.parent.mkdir(parents=True, exist_ok=True)

        font_name = "BMHeiti"
        pdfmetrics.registerFont(TTFont(font_name, "/System/Library/Fonts/STHeiti Medium.ttc", subfontIndex=0))
        base = getSampleStyleSheet()
        styles = {
            "cover_label": ParagraphStyle(
                "cover_label", parent=base["Normal"], fontName=font_name,
                fontSize=10, leading=15, textColor=colors.HexColor("#2F7CF6"),
                alignment=TA_CENTER, spaceAfter=7,
            ),
            "title": ParagraphStyle(
                "title", parent=base["Title"], fontName=font_name,
                fontSize=25, leading=34, textColor=colors.HexColor("#14172A"),
                alignment=TA_CENTER, spaceAfter=14,
            ),
            "subtitle": ParagraphStyle(
                "subtitle", parent=base["Normal"], fontName=font_name,
                fontSize=11, leading=18, textColor=colors.HexColor("#596174"),
                alignment=TA_CENTER, spaceAfter=17,
            ),
            "h2": ParagraphStyle(
                "h2", parent=base["Heading2"], fontName=font_name,
                fontSize=16, leading=23, textColor=colors.HexColor("#1B365D"),
                spaceBefore=10, spaceAfter=9,
            ),
            "body": ParagraphStyle(
                "body", parent=base["BodyText"], fontName=font_name,
                fontSize=9.5, leading=15, textColor=colors.HexColor("#3D3D3A"),
                spaceAfter=6,
            ),
            "bullet": ParagraphStyle(
                "bullet", parent=base["BodyText"], fontName=font_name,
                fontSize=9.2, leading=14.5, leftIndent=12, firstLineIndent=-8,
                textColor=colors.HexColor("#3D3D3A"), spaceAfter=4,
            ),
            "small": ParagraphStyle(
                "small", parent=base["BodyText"], fontName=font_name,
                fontSize=8.2, leading=12.5, textColor=colors.HexColor("#5E5D59"),
            ),
            "code": ParagraphStyle(
                "code", parent=base["Code"], fontName=font_name,
                fontSize=7.4, leading=11, backColor=colors.HexColor("#F6F7FB"),
                borderColor=colors.HexColor("#DFE3EC"), borderWidth=.5,
                borderPadding=7, spaceBefore=4, spaceAfter=8,
            ),
        }

        doc = SimpleDocTemplate(
            str(output), pagesize=A4, rightMargin=15 * mm, leftMargin=15 * mm,
            topMargin=18 * mm, bottomMargin=17 * mm, title=title, author="报名管家",
        )
        story = [
            Spacer(1, 18 * mm),
            Paragraph("报名管家 · GEO PAGE BLUEPRINT", styles["cover_label"]),
            Paragraph(title, styles["title"]),
        ]

        subtitle_nodes = root.xpath("//header/p[not(contains(@class,'k'))]")
        if subtitle_nodes:
            story.append(Paragraph(_text(subtitle_nodes[0]), styles["subtitle"]))

        meta_items = [_text(node) for node in root.xpath("//header//ul[contains(@class,'meta')]/li")]
        if meta_items:
            meta_data = [[Paragraph(item, styles["small"]) for item in meta_items[:2]]]
            if len(meta_items) > 2:
                meta_data.append([Paragraph(item, styles["small"]) for item in meta_items[2:4]])
            meta_table = Table(meta_data, colWidths=[82 * mm, 82 * mm])
            meta_table.setStyle(TableStyle([
                ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#F6F7FB")),
                ("BOX", (0, 0), (-1, -1), .5, colors.HexColor("#DFE3EC")),
                ("INNERGRID", (0, 0), (-1, -1), .35, colors.HexColor("#DFE3EC")),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("RIGHTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 7),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
            ]))
            story.extend([meta_table, Spacer(1, 10 * mm)])

        cards = []
        for card in root.xpath("//div[contains(@class,'cards')]/article"):
            card_text = "<b>%s</b><br/>%s<br/><font color='#636B7F' size='8'>%s</font>" % (
                _text(card.xpath("./p")[0]) if card.xpath("./p") else "",
                _text(card.xpath("./h3")[0]) if card.xpath("./h3") else "",
                _text(card.xpath("./span")[0]) if card.xpath("./span") else "",
            )
            cards.append(Paragraph(card_text, styles["small"]))
        if cards:
            while len(cards) % 2:
                cards.append(Paragraph("", styles["small"]))
            card_rows = [cards[i:i + 2] for i in range(0, len(cards), 2)]
            card_table = Table(card_rows, colWidths=[82 * mm, 82 * mm])
            card_table.setStyle(TableStyle([
                ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#FAF9F5")),
                ("BOX", (0, 0), (-1, -1), .5, colors.HexColor("#E8E5DA")),
                ("INNERGRID", (0, 0), (-1, -1), .35, colors.HexColor("#E8E5DA")),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 9),
                ("RIGHTPADDING", (0, 0), (-1, -1), 9),
                ("TOPPADDING", (0, 0), (-1, -1), 8),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
            ]))
            story.extend([card_table, PageBreak()])

        for index, section in enumerate(root.xpath("//main/section"), 1):
            h2 = section.xpath("./h2")
            if h2:
                story.append(Paragraph(f"{index:02d}  {_text(h2[0])}", styles["h2"]))
            for child in section:
                tag = child.tag.lower() if isinstance(child.tag, str) else ""
                if tag == "p" and "k" not in (child.get("class") or ""):
                    story.append(Paragraph(_text(child), styles["body"]))
                elif tag == "ul":
                    for item in child.xpath("./li"):
                        story.append(Paragraph("• " + _text(item), styles["bullet"]))
                elif tag == "div" and "table-wrap" in (child.get("class") or ""):
                    rows = []
                    for tr in child.xpath(".//tr"):
                        cells = tr.xpath("./th|./td")
                        rows.append([Paragraph(_text(cell), styles["small"]) for cell in cells])
                    if rows and rows[0]:
                        columns = len(rows[0])
                        table = Table(rows, repeatRows=1, colWidths=[164 * mm / columns] * columns)
                        table.setStyle(TableStyle([
                            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#EEF2F7")),
                            ("TEXTCOLOR", (0, 0), (-1, 0), colors.HexColor("#1B365D")),
                            ("GRID", (0, 0), (-1, -1), .35, colors.HexColor("#D1CFC5")),
                            ("VALIGN", (0, 0), (-1, -1), "TOP"),
                            ("LEFTPADDING", (0, 0), (-1, -1), 4),
                            ("RIGHTPADDING", (0, 0), (-1, -1), 4),
                            ("TOPPADDING", (0, 0), (-1, -1), 5),
                            ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                        ]))
                        story.extend([Spacer(1, 2 * mm), table, Spacer(1, 4 * mm)])
                elif tag == "figure":
                    caption = child.xpath("./figcaption")
                    if caption:
                        story.append(Paragraph("<b>" + _text(caption[0]) + "</b>", styles["body"]))
                    code = child.xpath(".//code")
                    if code:
                        code_text = _clean("\n".join(code[0].itertext())).replace("<", "&lt;").replace(">", "&gt;")
                        story.append(Paragraph(code_text, styles["code"]))
            story.append(Spacer(1, 3 * mm))

        def page_decor(canvas, document):
            canvas.saveState()
            canvas.setStrokeColor(colors.HexColor("#DFE3EC"))
            canvas.line(15 * mm, 12 * mm, 195 * mm, 12 * mm)
            canvas.setFillColor(colors.HexColor("#737B8D"))
            canvas.setFont(font_name, 8)
            canvas.drawString(15 * mm, 7.5 * mm, "报名管家高校开学季 GEO 子页面 PRD")
            canvas.drawRightString(195 * mm, 7.5 * mm, f"第 {document.page} 页")
            canvas.restoreState()

        doc.build(story, onFirstPage=page_decor, onLaterPages=page_decor)
