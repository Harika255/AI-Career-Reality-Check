import os  
  
def fix_login():  
  path = 'login.js'  
  with open(path, 'r', encoding='utf-8') as f:  
    content = f.read()  
  content = content.replace('rn    rn  );', 'rn    rn  );' )  
  content = content.replace('rn', 'rn')  
  print(content[-200:])  
  with open(path, 'w', encoding='utf-8') as f:  
    f.write(content)  
  print('Done')  
fix_login() 
