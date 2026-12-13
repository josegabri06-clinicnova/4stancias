"""Convierte los bloques de varias líneas de la plantilla en bucles de párrafos (docxtemplater paragraphLoop)
y elimina viñetas/números vacíos sobrantes. Uso: python3 preparar_plantilla.py <entrada.docx> <salida.docx>"""
import sys, zipfile, re
src, dst = sys.argv[1], sys.argv[2]
LOOPS = ['BLOQUE_ARRENDATARIO','BLOQUE_EXPOSITIVO_II','BLOQUE_CLAUSULA_PRIMERA_OBJETO','BLOQUE_DOMICILIO_Y_CAUSA',
         'BLOQUE_GARANTIA_ADICIONAL','BLOQUE_USO_EXCLUSIVO','CLAUSULA_17_AVALISTA','FIRMA_EXTRA_CONTRATO',
         'INVENTARIO_VIVIENDA','CUERPO_ANEXO_II','FIRMA_EXTRA_ANEXO_II']
zin = zipfile.ZipFile(src)
x = zin.read('word/document.xml').decode()
PARA = re.compile(r'<w:p[ >](?:(?!<w:p[ >]).)*?</w:p>', re.S)
txt = lambda p: ''.join(re.findall(r'<w:t(?: [^>]*)?>([^<]*)</w:t>', p))
stats = {'loops': 0, 'vacios': 0}
def repl(m):
    p = m.group(0)
    s = txt(p).strip()
    mm = re.fullmatch(r'\{\{([A-Z0-9_]+)\}\}', s)
    if mm and mm.group(1) in LOOPS:
        name = mm.group(1)
        ppr = (re.search(r'<w:pPr>.*?</w:pPr>', p, re.S) or [''])[0]
        ppr = ppr if isinstance(ppr, str) else ppr.group(0)
        run = re.search(r'<w:r[ >](?:(?!<w:r[ >]).)*?\{\{' + name + r'\}\}.*?</w:r>', p, re.S).group(0)
        rpr = re.search(r'<w:rPr>.*?</w:rPr>', run, re.S)
        rpr = rpr.group(0) if rpr else '<w:rPr></w:rPr>'
        rpr_b = rpr if '<w:b/>' in rpr else rpr.replace('<w:rPr>', '<w:rPr><w:b/><w:bCs/>', 1)
        ppr_tag = re.sub(r'<w:numPr>.*?</w:numPr>', '', ppr, flags=re.S)  # los párrafos del bucle no llevan viñeta
        tag = lambda t: f'<w:p>{ppr_tag}<w:r>{rpr}<w:t xml:space="preserve">{t}</w:t></w:r></w:p>'
        mid = (f'<w:p>{ppr}<w:r>{rpr_b}<w:t xml:space="preserve">{{{{#b}}}}{{{{t}}}}{{{{/b}}}}</w:t></w:r>'
               f'<w:r>{rpr}<w:t xml:space="preserve">{{{{^b}}}}{{{{t}}}}{{{{/b}}}}</w:t></w:r></w:p>')
        stats['loops'] += 1
        return tag('{{#' + name + '}}') + mid + tag('{{/' + name + '}}')
    if '<w:numPr>' in p and not s:
        stats['vacios'] += 1
        return ''
    return p
x = PARA.sub(repl, x)
print(stats)
zout = zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED)
for it in zin.infolist():
    zout.writestr(it, x.encode() if it.filename == 'word/document.xml' else zin.read(it.filename))
zout.close()
