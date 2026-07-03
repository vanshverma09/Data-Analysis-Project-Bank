import pymysql
import getpass

def main():
    print("=== Create MySQL Database ===")
    password = getpass.getpass("Enter your MySQL root password (or press enter for empty): ")
    
    try:
        # Connect to MySQL server (not a specific database)
        conn = pymysql.connect(
            host='localhost',
            user='root',
            password=password,
            port=3306
        )
        print("Connected to MySQL successfully!")
        
        # Create database
        cursor = conn.cursor()
        cursor.execute("CREATE DATABASE IF NOT EXISTS banking_credit_risk;")
        conn.commit()
        
        print("Database 'banking_credit_risk' created successfully (or already exists).")
        
        conn.close()
        
    except pymysql.Error as e:
        print(f"Error connecting to MySQL: {e}")
        print("Please make sure MySQL is running and the password is correct.")

if __name__ == "__main__":
    main()
