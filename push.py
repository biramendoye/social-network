import subprocess

commit_message = input("Enter commit message: ")
        # Add changes to the staging area
subprocess.run(["git", "add", "."], check=True)
        
        # Commit changes
subprocess.run(["git", "commit", "-m", commit_message], check=True)
        
        # Push changes to the remote repository
subprocess.run(["git", "push --force"], check=True)
        
print("Changes committed and pushed successfully!")
