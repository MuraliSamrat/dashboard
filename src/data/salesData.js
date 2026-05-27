// Raw CSV data embedded directly — no fetch needed, works on Vercel out of the box
const RAW_CSV = `month,product,category,sales_rep,region,deals_closed,revenue,target,customer_type
Jan,Cloud Hosting,Infrastructure,Arjun Sharma,South,12,142000,120000,Enterprise
Jan,Cybersecurity Suite,Security,Priya Nair,North,8,98000,90000,SMB
Jan,ERP Software,Software,Ravi Kumar,East,5,210000,200000,Enterprise
Jan,IT Support Contract,Services,Sneha Mehta,West,20,75000,80000,SMB
Jan,Data Analytics Platform,Analytics,Karan Singh,South,7,165000,150000,Enterprise
Feb,Cloud Hosting,Infrastructure,Arjun Sharma,South,15,178000,120000,Enterprise
Feb,Cybersecurity Suite,Security,Priya Nair,North,10,122000,90000,SMB
Feb,ERP Software,Software,Ravi Kumar,East,4,168000,200000,Enterprise
Feb,IT Support Contract,Services,Sneha Mehta,West,18,67500,80000,SMB
Feb,Data Analytics Platform,Analytics,Karan Singh,South,9,211500,150000,Enterprise
Mar,Cloud Hosting,Infrastructure,Arjun Sharma,South,10,118000,130000,SMB
Mar,Cybersecurity Suite,Security,Priya Nair,North,14,171500,100000,Enterprise
Mar,ERP Software,Software,Ravi Kumar,East,6,252000,200000,Enterprise
Mar,IT Support Contract,Services,Sneha Mehta,West,25,93750,85000,SMB
Mar,Data Analytics Platform,Analytics,Karan Singh,South,5,117500,160000,SMB
Apr,Cloud Hosting,Infrastructure,Arjun Sharma,South,18,213000,130000,Enterprise
Apr,Cybersecurity Suite,Security,Priya Nair,North,9,110250,100000,SMB
Apr,ERP Software,Software,Ravi Kumar,East,7,294000,220000,Enterprise
Apr,IT Support Contract,Services,Sneha Mehta,West,22,82500,85000,SMB
Apr,Data Analytics Platform,Analytics,Karan Singh,South,11,258500,160000,Enterprise
May,Cloud Hosting,Infrastructure,Arjun Sharma,South,14,165500,140000,SMB
May,Cybersecurity Suite,Security,Priya Nair,North,12,147000,110000,Enterprise
May,ERP Software,Software,Ravi Kumar,East,5,210000,220000,Enterprise
May,IT Support Contract,Services,Sneha Mehta,West,30,112500,90000,SMB
May,Data Analytics Platform,Analytics,Karan Singh,South,8,188000,170000,Enterprise
Jun,Cloud Hosting,Infrastructure,Arjun Sharma,South,20,237000,140000,Enterprise
Jun,Cybersecurity Suite,Security,Priya Nair,North,7,85750,110000,SMB
Jun,ERP Software,Software,Ravi Kumar,East,9,378000,230000,Enterprise
Jun,IT Support Contract,Services,Sneha Mehta,West,28,105000,90000,SMB
Jun,Data Analytics Platform,Analytics,Karan Singh,South,13,305500,170000,Enterprise`;

export default RAW_CSV;
