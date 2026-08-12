import openpyxl
wb = openpyxl.load_workbook('SVAJANA DIAGNOSTIC CENTRE MRP LIST.xlsx', data_only=True)
sheet = wb.active
rows = list(sheet.iter_rows(values_only=True))
print('sheets:', wb.sheetnames)
print('title:', sheet.title)
print('total rows:', len(rows))
print('header:', rows[0])
for i, row in enumerate(rows[1:11], start=2):
    print(i, row)
