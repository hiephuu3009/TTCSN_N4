from pathlib import Path
from docx import Document
from docx.shared import Inches,Pt,RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from lxml import html
import re
r=Path("docs/Bao-ve")
h=html.fromstring((r/'JobWeb.html').read_text(encoding='utf8'))
d=Document()
s=d.sections[0]
s.page_width=Inches(8.5);s.page_height=Inches(11)
s.top_margin=s.bottom_margin=s.left_margin=s.right_margin=Inches(1)
def elem(name,**args):
 e=OxmlElement('w:'+name)
 for k,v in args.items():e.set(qn('w:'+k),v)
 return e
for sty,size in [('Normal',12),('Title',19),('Heading 1',16),('Heading 2',14),('Heading 3',12),('Header',10),('Footer',10)]:
 x=d.styles[sty];x.font.name="Times New Roman";x.font.size=Pt(size);x.font.color.rgb=RGBColor.from_string("000000");x.font.bold=sty.startswith('Heading') or sty=='Title';x.font.italic=False
 f=x.paragraph_format;f.space_before=Pt(8 if sty.startswith('Heading') else 0);f.space_after=Pt(6);f.line_spacing=1.1;f.widow_control=True
 for z in x.element.xpath('.//w:rFonts'):
  for key in list(z.attrib):
   if 'theme' in key.lower(): del z.attrib[key]
 for z in x.element.xpath('.//w:pBdr'):z.getparent().remove(z)
s.header.paragraphs[0].text='JOBWEB     /     NHÓM 4                                            THỰC TẬP CHUYÊN NGÀNH'
footer=s.footer.paragraphs[0];footer.alignment=2;footer.add_run('JobWeb     /     Trang ');footer._p.append(elem('fldSimple',instr='PAGE'))
def p(t,b='',st='Normal',keep=False):
 a=d.add_paragraph(style=st)
 if b:a.add_run(b+'  ').bold=True
 a.add_run(t);a.paragraph_format.keep_with_next=keep;a.paragraph_format.keep_together=True
 return a
def head(t,n=1,new=False):
 a=d.add_heading(t,n);a.paragraph_format.page_break_before=new;return a
def table(lines,widths):
 t=d.add_table(rows=0,cols=len(widths));t.autofit=False
 for c,w in zip(t.columns,widths):c.width=Inches(w)
 for i,line in enumerate(lines):
  row=t.add_row();pr=row._tr.get_or_add_trPr();pr.append(elem('cantSplit'))
  if i==0:pr.append(elem('tblHeader'))
  for cell,v,w in zip(row.cells,line,widths):
   cell.width=Inches(w);a=cell.paragraphs[0];a.paragraph_format.space_before=Pt(3);a.paragraph_format.space_after=Pt(3)
   u=a.add_run(v);u.bold=i==0;u.font.size=Pt(11)
   cell._tc.get_or_add_tcPr().append(elem('shd',fill='DEE8F3' if i==0 else 'F4F7FA' if i%2 else 'FFFFFF'))
p('Kịch bản bảo vệ JobWeb',st='Title')
p('Website hỗ trợ tìm kiếm và tuyển dụng việc làm',st='Heading 2')
p('Nhóm 4 trình bày hành trình của một hồ sơ từ khi ứng viên chọn tin đến khi nhà tuyển dụng phản hồi. Phần cuối dùng SQL để kiểm chứng số liệu trên màn hình quản trị.')
head('Tra cứu nhanh',2)
table([('Nội dung','Vị trí'),('Kịch bản 8 phút cho 5 thành viên','Phần 1'),('Nghiệp vụ tuyển dụng','Câu 1–12'),('Kiểm thử và phản biện','Câu 13–27'),('Kiến thức chuyên ngành','Câu 28–41'),('Cơ sở dữ liệu và SQL','Câu 42–54'),('Thống kê và câu hỏi khó','Câu 55–63'),('14 truy vấn MySQL có giải thích','Phần 3, Q01–Q14')],[4.45,2.05])
head('Ba con số cần giải thích nhất quán',2)
p('Bản báo cáo có 9 bảng với 95 dòng ghi Pass. Con số 133 trong phần tổng hợp còn thiếu 38 ca để đối chiếu. Chỉ giữ con số đó nếu có đủ minh chứng.','Kiểm thử thủ công.')
p('Lần chạy mvn test ngày 23/12/2026 có 59 bài đạt trên H2. Các bài tự động có thể kiểm tra lại nghiệp vụ trong bảng thủ công nên không cộng hai số.','Kiểm thử tự động.')
p('MySQL có 13 bảng ứng dụng và 1 bảng kỹ thuật Flyway. Khi trình bày sơ đồ 12 bảng trong báo cáo, cần phân biệt mô hình phân tích với cấu trúc đã triển khai.','Cơ sở dữ liệu.')
head('Cách luyện trước buổi bảo vệ',2)
p('Mỗi người chọn một câu, trả lời trong 30 giây rồi chỉ một bằng chứng trên màn hình, trong mã nguồn hoặc bằng truy vấn SQL. Số liệu minh họa được ghi nhận ngày 23/12/2026 và có thể thay đổi sau khi nhóm thực hành.')
head('1. Kịch bản trình bày trong 8 phút',new=True)
for e in h.get_element_by_id('talk'):
 t=e.text_content().replace(' · ','  ').replace('Q09 và đơn 3','Q09 với đơn 3').replace('0:00–0:50','0:00–0:50')
 if e.tag=='h2':continue
 if e.tag=='h3':head(t,2)
 else:p(t.replace('Nếu chỉ có 3 phút dành','Nếu chỉ có 3 phút, hãy dành'))
head('Bằng chứng nên mở sẵn khi trình bày',2)
table([('Câu hỏi của hội đồng','Mở ở đâu','Kết quả đã kiểm tra'),('Tin nào còn nhận đơn?','Q04','Tin 2 còn 3 chỗ, tin 3 còn 1 chỗ.'),('Đơn được xử lý ra sao?','Q09','Đơn 3 chuyển từ SUBMITTED sang INTERVIEW.'),('Ngày trống thể hiện thế nào?','Q12 và CSV','Từ 04 đến 07/12/2026 mỗi ngày có 0 đơn.'),('Vì sao hai tỷ lệ khác nhau?','Q11','2/5 được tính tiếp nhận, 1/5 đang phỏng vấn.'),('Ai được xem thống kê?','API thống kê','Admin nhận 200. Ứng viên và nhà tuyển dụng nhận 403.')],[2.3,1.35,2.85])
head('Khi dữ liệu khác với ví dụ',2)
p('Chạy lại Q04 trước khi nộp. Sau khi tạo đơn mới, Q09 có thể trả về một mã khác. Để đối chiếu Q12, giữ nguyên kỳ từ 02 đến 08/12/2026. Chỉ dùng số liệu toàn kỳ của Q11 khi màn hình cũng đang chọn toàn kỳ.')
d.styles['Heading 3'].paragraph_format.space_before=Pt(4)
d.styles['Heading 3'].paragraph_format.space_after=Pt(3)
head('2. Câu hỏi và trả lời mẫu',new=True)
counts=[]
for e in h.get_element_by_id('practice'):
 if e.tag=='h3':head(e.text_content(),2);counts.append(0)
 if e.tag=='details':
  counts[-1]+=1
  q=e.find('summary').text_content()
  p('Câu '+q.replace('Vượt qua tất cả bài test','Vượt qua tất cả bài kiểm thử'),st='Heading 3',keep=True)
  p(e.find('p').text_content().replace('năm lượt nộp','5 lượt nộp').replace('Mẫu cho key', 'Mẫu cho key'))
print(counts)
head('3. Thực hành SQL trên MySQL 8',new=True)
p('Chọn cơ sở dữ liệu jobweb trong Adminer. Chạy từng khối từ SELECT, WITH hoặc EXPLAIN đến dấu chấm phẩy. Các câu dưới đây chỉ đọc dữ liệu hoặc xem kế hoạch truy vấn. Đối chiếu cùng kỳ và cùng thời điểm với giao diện.')
sql=re.split(r'-- Q\d\d\.[^\n]*\n',(r/'JobWeb.sql').read_text(encoding='utf-8-sig'))[1:]
exp=Path("defense-review/exp.txt").read_text(encoding='utf8').strip().splitlines()
assert len(sql)==len(exp)==14 and sum(counts)==63
for i,(code,desc) in enumerate(zip(sql,exp),1):
 title,purpose,how,result=desc.split('|')
 head(f'Q{i:02}. '+title,2)
 p(purpose,keep=True)
 a=p(code.strip(),keep=True)
 a._p.get_or_add_pPr().append(elem('shd',fill='F0F4F8'));a.paragraph_format.line_spacing=1.05
 for u in a.runs:u.font.size=Pt(10.5)
 p(how,'Cách đọc lệnh.')
 p(result,'Giải thích kết quả.')
d.core_properties.title='Kịch bản bảo vệ JobWeb, 63 câu hỏi và 14 truy vấn SQL'
d.core_properties.author='Nhóm 4'
d.save(r/'JobWeb-Kich-ban-bao-ve-Nhom-4.docx')
