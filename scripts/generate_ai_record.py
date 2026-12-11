from pathlib import Path
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle

output = Path('Registro_de_Utilização_da_IA.pdf')
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name='TitleCustom', parent=styles['Title'], textColor=HexColor('#3f2b75'), fontSize=20, leading=24, spaceAfter=14))
styles.add(ParagraphStyle(name='BodyCustom', parent=styles['BodyText'], fontSize=10, leading=14, spaceAfter=8))
story = [Paragraph('Registro de Utilização da Inteligência Artificial', styles['TitleCustom']), Paragraph('Projeto Integrador - Sistema de Portfólio Profissional Dinâmico e Interativo', styles['BodyCustom'])]
sections = [
 ('Contexto', 'A IA foi utilizada como apoio para revisar requisitos, organizar componentes, propor testes e revisar a implementação. Todas as sugestões foram avaliadas, adaptadas e validadas pelo desenvolvedor.'),
 ('Exemplo 1 - Interface e requisitos', 'Prompt: “Revise os documentos de requisitos e implemente as funcionalidades restantes do portfólio, inspirado no layout de referência.”<br/>Resultado aproveitado: arquitetura com dados separados, cards, filtro, modal de detalhes, tema e formulário.<br/>Intervenção humana: seleção do escopo viável no front-end e revisão de conteúdo, cores e dados.'),
 ('Exemplo 2 - Testes', 'Prompt: “Crie testes para filtro de projetos e validação de contato.”<br/>Resultado aproveitado: funções puras e testes com Vitest.<br/>Intervenção humana: definição dos limites de campos conforme requisitos e criação do plano de testes.'),
 ('Revisão e decisões técnicas', 'A equipe executou lint, testes e build. Manteve React, TypeScript, Vite e Vitest, sem dependências visuais extras. Funcionalidades que exigem servidor - entrega de e-mail, CAPTCHA, limite de envio e persistência - foram registradas como pendências reais de integração, sem simulação indevida.'),
 ('Uso responsável', 'A IA não substituiu a validação humana. Dados pessoais, URLs e credenciais não foram inventados. A autoria, as decisões técnicas e a aprovação final permanecem com o desenvolvedor.')]
for heading, text in sections:
    story.extend([Paragraph(heading, styles['Heading2']), Paragraph(text, styles['BodyCustom']), Spacer(1, 4)])
table = Table([['Etapa', 'Evidência'], ['Implementação', 'Componentes, dados e regras em arquivos separados'], ['Validação', 'npm test, npm run lint e npm run build'], ['Documentação', 'TestCasePlan.md e Evidencias_de_Testes.md']], colWidths=[4.2*cm, 11.5*cm])
table.setStyle(TableStyle([('BACKGROUND', (0,0), (-1,0), HexColor('#3f2b75')), ('TEXTCOLOR', (0,0), (-1,0), HexColor('#ffffff')), ('GRID', (0,0), (-1,-1), .35, HexColor('#bdb4d3')), ('VALIGN', (0,0), (-1,-1), 'TOP'), ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'), ('FONTNAME', (0,1), (-1,-1), 'Helvetica'), ('FONTSIZE', (0,0), (-1,-1), 9), ('LEADING', (0,0), (-1,-1), 12), ('PADDING', (0,0), (-1,-1), 7)]))
story.extend([Spacer(1, 8), table])
SimpleDocTemplate(str(output), pagesize=A4, rightMargin=2*cm, leftMargin=2*cm, topMargin=1.8*cm, bottomMargin=1.8*cm, title='Registro de Utilização da IA').build(story)
