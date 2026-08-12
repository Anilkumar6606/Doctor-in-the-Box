import json
import openpyxl
wb = openpyxl.load_workbook('SVAJANA DIAGNOSTIC CENTRE MRP LIST.xlsx', data_only=True)
sheet = wb.active
rows = list(sheet.iter_rows(values_only=True))
records = []
for row in rows[2:]:
    if not row or row[0] is None:
        continue
    sno = row[0]
    name = row[1]
    price = row[2]
    if sno is None or name is None or price is None:
        continue
    try:
        sno = int(sno)
    except Exception:
        continue
    if isinstance(price, str):
        price = price.replace(',', '').strip()
        if price == '':
            continue
        try:
            price = int(float(price))
        except Exception:
            continue
    else:
        try:
            price = int(price)
        except Exception:
            continue
    records.append({
        'sno': sno,
        'name': str(name).strip(),
        'price': price,
        'category': 'General'
    })
print('records:', len(records))
with open('data.js', 'w', encoding='utf-8') as f:
    f.write('const testData = ')
    json.dump(records, f, ensure_ascii=False, indent=4)
    f.write(';\n')
