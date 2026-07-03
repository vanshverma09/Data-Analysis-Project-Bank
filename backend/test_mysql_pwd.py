import pymysql

passwords = ["", "root", "password", "admin", "123456", "mysql", "vansh"]
success = False
for pwd in passwords:
    try:
        conn = pymysql.connect(host='localhost', user='root', password=pwd)
        print(f"Success with password: '{pwd}'")
        cursor = conn.cursor()
        cursor.execute("CREATE DATABASE IF NOT EXISTS banking_credit_risk;")
        conn.commit()
        conn.close()
        success = True
        break
    except Exception as e:
        pass

if not success:
    print("Failed to connect with common passwords.")
