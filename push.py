import subprocess

commit_message = input("Enter commit message: ")
subprocess.run(["git", "add", "."], check=True)
subprocess.run(["git", "commit", "-m", commit_message], check=True)
subprocess.run(["git", "push"], check=True)
        
print("Changes committed and pushed successfully!")
