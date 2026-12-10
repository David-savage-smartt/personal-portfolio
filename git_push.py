from datetime import datetime
import argparse
from pathlib import Path
import subprocess

REPORT_FILE = Path("git_push_reports.txt")

def write_report(message):
    with open(REPORT_FILE, "a", encoding="utf-8") as report:
        report.write(message + "\n")
        
def get_arguments():
    parser = argparse.ArgumentParser(description="Python Automation of GitHub Pushing")
    
    parser.add_argument(
        "--message",
        required=True,
        help="Commit message for the Git commit."
    )
    parser.add_argument(
        "--remote",
        help="GitHub repository URL (only needed if origin is not configured)."
    )
    parser.add_argument(
        "--branch",
        default="main",
        help="Target Git branch. Defaults to main."
    )
    parser.add_argument(
        "--build",
        action="store_true",
        help="Run npm run build before pushing."
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Preview operations without committing or pushing."
    )
    
    return parser.parse_args()

def run_command(command, description):
    print(f"\nChecking Description: {description}")

    write_report(f"Process: {description}")
    write_report(f"Command: {' '.join(command)}")

    try:
        result = subprocess.run(
            command,
            capture_output=True,
            text=True
        )

        if result.stdout.strip():
            write_report(f"Output: {result.stdout.strip()}")

        if result.stderr.strip():
            write_report(f"Error/Warning Log: {result.stderr.strip()}")

        if result.returncode == 0:
            status = "SUCCESS"
        else:
            status = "FAILED"

        write_report(f"Exit Code: {result.returncode}")
        write_report(f"Status: {status} | Description: {description}")

        print(status)

        return result

    except FileNotFoundError as error:
        print(error)
        write_report(f"Error: {error}")

    return None


def check_git_installation():
    result = run_command(["git", "--version"], description="Git installation check")
    
    if result is None or result.returncode != 0:
        print("Git is not installed. Cant proceed. \n Install git from https://git-scm.com/install/")
        write_report("!!! GIT INSTALLATION CHECK FAILED. !!!")
        
        return False
    
    return True


def check_git_config():

    configurations = {
        "username": ["git", "config", "user.name"],
        "email": ["git", "config", "user.email"]
    }

    missing_configurations = []

    for description, command in configurations.items():

        result = run_command(command, description)

        if result is None or result.returncode != 0 or not result.stdout.strip():
            missing_configurations.append(description)
            print(f"{description} is not configured.")
            write_report(f"{description} is not configured.")

    if missing_configurations:
        write_report(f"Git configuration incomplete: {missing_configurations}")
        return False

    write_report("Git username and email successfully verified.")
    return True


# def inspect_gitignore():
    
#     #access git ignore file
#     gitignore_file = Path(".gitignore")
    
#     if gitignore_file.exists():
#         forbiden_content = [
#             ".env",
#             ".env.local",
#             "__pycache__/",
#             "node_modules/"
#         ] #list of forbidden content like api_key, env, key etc
#         missing_content = []
        
#         with open(gitignore_file, "r", encoding="utf-8") as file:
#             contents = file.read()
            
#             for content in forbiden_content:
#                 if content not in contents:
#                     missing_content.append(content)  
                    
#         consent = input(f"Would you like to add the following files to your .gitignore (y/n)?\n{missing_content}")
        
#         if consent.strip().lower() == "y":
#             with open(gitignore_file, "a", encoding="utf-8") as file:
#                 for mc in missing_content:
#                     file.write(mc + "\n")
#             write_report(f"Consent given for git ignore update\nFiles added: {missing_content}")
#             print(f"files added to gitignore: {missing_content}")
#         else:
#             write_report(f"Consent not given for git ignore update\nFiles added: NIL")
#             print("no file added to gitignore")
    
#     else:
#         print(".gitignore not found")   
#         write_report(f"no gitignore file was found")

def inspect_gitignore():

    gitignore_file = Path(".gitignore")

    if gitignore_file.exists():

        forbidden_content = [
            ".env",
            ".env.local",
            "__pycache__/",
            "node_modules/"
        ]

        missing_content = []

        with open(gitignore_file, "r", encoding="utf-8") as file:
            contents = file.read()

            for content in forbidden_content:
                if content not in contents:
                    missing_content.append(content)

        if missing_content:
            consent = input(
                f"Would you like to add the following entries "
                f"to your .gitignore (y/n)?\n{missing_content}\n"
            )

            if consent.strip().lower() == "y":

                with open(gitignore_file, "a", encoding="utf-8") as file:
                    for mc in missing_content:
                        file.write(mc + "\n")

                write_report(
                    f"Consent given for gitignore update\n"
                    f"Entries added: {missing_content}"
                )
                print(f"Entries added to gitignore: {missing_content}")

            else:
                write_report(
                    "Consent not given for gitignore update\n"
                    "Entries added: NIL"
                )
                print("No entries added to gitignore.")

        else:
            print(".gitignore inspection passed. No missing entries.")
            write_report(".gitignore inspection passed.")

    else:
        print(".gitignore not found.")
        write_report(".gitignore not found.")

            
def init_repo():
    command = ["git", "init"]
    description = "Initialise repo"
    
    if Path(".git").exists():
        print("Git repository already initialised.")
        write_report("Git repository already exists.")
        return True
    
    try:
        result = run_command(command, description)
        
        if result is None:
            print("result is None")
            
            return False
        
        if result.returncode != 0:
            print("Error initialising command:" + result.stderr)
            write_report("Error initialising command:" + result.stderr)
            return False
        
        write_report(f"Repo successfully initialised: {result.stdout}")
        
        return True
    
    except Exception as e:
        print(f"ERROR RUNNING INIT COMMAND {e}")
        write_report(f"ERROR RUNNING INIT COMMAND {e}")
        
        return False
    
        

def stage_files():
    
    command = ["git", "add", "-A"]
    description = "Staging files"
    
    try:
        result = run_command(command, description)
        
        if result is None:
            return False

        if result.returncode != 0:
            print("Error staging files:" + result.stderr)
            write_report(f"Error Staging files: \nSTATUS CODE: {result.returncode} \nERROR LOG: {result.stderr}")
            return False
        
    
        staged_result = run_command(
            ["git", "diff", "--cached", "--name-status"],
            "Inspect staged files"
        )

        if staged_result is None or staged_result.returncode != 0:
            write_report("Could not inspect staged files.")
            return False

        staged_files = staged_result.stdout.strip()

        if not staged_files:
            print("No changes detected. Nothing to commit.")
            write_report("No changes detected. Nothing to commit.")
            return []

        print("Files staged successfully.")
        write_report(
            f"Success staging files:\n"
            f"STAGED FILES:\n{staged_files}"
        )

        return staged_files

    
    except Exception as e:
        print(e)
        write_report(f"ERROR: {e}")
        
        return False


def create_commit(message):
    
    command = ["git", "commit", "-m", message]
    description = "Create Git commit"
    
    try:
        result = run_command(command, description)
        
        if result is None:
            return False
        
        if result.returncode != 0:
            print("Couldnt commit change to github" + result.stderr)
            write_report(f"Error commiting change to github\nSTATUS CODE: {result.returncode}\nLOG: {result.stdout}")
            
            return False
        
        print("Changes commited Successfully")
        write_report(f"Commit Successful\nSTATUS CODE: {result.returncode}\nLOG: {result.stdout}")
    
        return True
    
    except Exception as e:
        print(f"ERROR: {e}")
        write_report(f"ERROR COMMITTING CHANGES: {e}") 
    
        return False
        
        
def configure_branch(branch="main"):
    
    command = ["git", "branch", "-M", branch]
    description = "Configure local Git branch."
    
    try:
        result = run_command(command, description)
        
        if  result is None:
            return False
        
        if result.returncode != 0:
            print("Couldnt Configure GitHub remote and branch.")
            write_report(f"Configure GitHub remote and branch.\nSTATUS CODE: {result.returncode}\n LOG: {result.stderr}")
            
            return False
        
        print("Remote Branch Configured")
        write_report(f"Configure GitHub remote and branch.\nSTATUS CODE: {result.returncode}\n LOG: {result.stdout}")
   
        return True
    
    except Exception as e:
        print(f"ERROR: {e}")
        write_report(f"ERROR CONFIGURING BRANCH")
        
        return False
        

def configure_remote(remote_url=None):
    
    description = "Check GitHub remote configuration"
    command = ["git", "remote"]
    
    result = run_command(command, description)
    
    if result is None or result.returncode != 0:
        write_report("GIT REMOTES\nCould not retrieve Git remotes")
        
        return False
    
    existing_remotes = result.stdout.splitlines()
    
    if "origin" in existing_remotes:
        result = run_command(
            ["git", "remote", "get-url", "origin"],
            "Retrieve origin URL"
        )
        
        if result is None or result.returncode != 0:
            write_report("RETRIEVE ORIGIN URL\nCould not retrieve origin url")
            
            return False
        
        existing_url = result.stdout.strip()
        
        if remote_url and (existing_url != remote_url):
            print("URL mismatch (remote and existing)")
            write_report(f"Remote URL mismatch.\nExisting: {existing_url}\nSupplied: {remote_url}")
            
            return False
        
        print(f"Existing remote found: {existing_url}")
        write_report(f"Existing origin reused: {existing_url}")
        
        return  True
    
    if not remote_url:
        print("No origin remote configured. Please provide --remote.")
        write_report("No origin remote configured and no URL supplied.")
        
        return False
    
    result = run_command(
        ["git", "remote", "add", "origin", remote_url],
        "Add GitHub remote"
    )

    if result is None or result.returncode != 0:
        write_report("Failed to add GitHub remote.")
        
        return False

    print("GitHub remote configured successfully.")
    write_report(f"GitHub remote added: {remote_url}")

    return True


def check_sensitive_files(staged_files):

    sensitive_patterns = [
        ".env",
        ".env.local",
        ".env.production",
        ".pem",
        ".key",
        "id_rsa",
        "credentials.json"
    ]

    flagged_files = []

    for line in staged_files.splitlines():

        # Git's name-status output starts with a status code.
        parts = line.split("\t", 1)

        if len(parts) < 2:
            continue

        filename = parts[1]
        filename_lower = filename.lower()

        # Allow example environment files.
        if filename_lower.endswith(".example"):
            continue

        if any(
            pattern in Path(filename_lower).name
            for pattern in sensitive_patterns
        ):
            flagged_files.append(filename)

    if flagged_files:
        print("WARNING: Potentially sensitive files detected!")
        print(flagged_files)

        write_report(f"Potentially sensitive files detected: {flagged_files}")
        return False

    write_report("Basic sensitive filename check passed.")
    return True


def push_to_git(branch="main"):
    
    command = ["git", "push", "-u", "origin", branch] #adjust this to be dynamic to main or master
    description = "Push to GitHub."
    
    try:
        result = run_command(command, description)
        
        if  result is None:
            return False
        
        if result.returncode != 0:
            # for future ref: create alternate command to try a different branch and log change              
            print(f"Error pushing to Git: {result.stderr}")
            write_report(f"Push to GitHub.\nSTATUS CODE: {result.returncode}\nLOG: {result.stderr}")
            
            return False
        
        print("Push successful")
        write_report(f"Push to GitHub.\nSTATUS CODE: {result.returncode}\nLOG: {result.stdout}")
        
        return True
        
    except Exception as e:
        print(f"ERROR: {e}")
        write_report(f"ERROR RUNNING PUSH GIT: {e}")
        
        return False


def run_build():

    result = run_command(
        ["npm", "run", "build"],
        "Production build verification"
    )

    if result is None or result.returncode != 0:
        write_report("Build verification failed.")
        print("Build failed. Stopping deployment process.")
        return False

    write_report("Build verification passed.")
    return True

    

def main():

    args = get_arguments()
    start_time = datetime.now()

    # Start report
    write_report("\n" + "=" * 50)
    write_report("GIT PUSH REPORT")
    write_report(f"DATE: {start_time.strftime('%d/%m/%Y, %H:%M:%S')}")
    write_report(f"COMMIT MESSAGE: {args.message}")
    write_report(f"TARGET BRANCH: {args.branch}")
    write_report(f"BUILD VERIFICATION: {args.build}")
    write_report(f"DRY RUN: {args.dry_run}")
    write_report("=" * 50)

    print("\nGit Push Assistant Initiated")
    print(f"Commit Message: {args.message}")
    print(f"Target Branch: {args.branch}")

    # 1. Check Git installation
    if not check_git_installation():
        write_report("PROCESS STOPPED: Git unavailable.")
        return

    # 2. Check Git identity
    if not check_git_config():
        print("Git username/email configuration is incomplete.")
        write_report("PROCESS STOPPED: Git identity check failed.")
        return

    # 3. Dry-run mode
    if args.dry_run:

        print("\nDRY RUN: No repository changes will be made.")


        planned_operations = [
            "Inspect .gitignore.",
            "Initialise repository if necessary.",
            "Configure or verify GitHub remote.",
            f"Configure branch: {args.branch}.",
            "Stage and inspect project files.",
            "Check staged filenames for sensitive content.",
            f"Create commit: {args.message}.",
            f"Push branch {args.branch} to GitHub."
        ]

        if args.build:
            planned_operations.insert(0, "Run production build verification.")

        for operation in planned_operations:
            print(f"[PREVIEW] {operation}")
            write_report(f"[DRY RUN] {operation}")

        write_report("DRY RUN COMPLETED. No changes made.")
        print("\nDry run completed. No changes made.")
        return

    # 4. Optional build verification
    if args.build:
        if not run_build():
            write_report("PROCESS STOPPED: Build verification failed.")
            return

    # 5. Inspect .gitignore
    inspect_gitignore()

    # 6. Initialise repository
    if not init_repo():
        write_report("PROCESS STOPPED: Repository initialisation failed.")
        return

    # 7. Configure GitHub remote
    if not configure_remote(args.remote):
        write_report("PROCESS STOPPED: Remote configuration failed.")
        return

    # 8. Configure branch
    if not configure_branch(args.branch):
        write_report("PROCESS STOPPED: Branch configuration failed.")
        return

    # 9. Stage files
    staged_files = stage_files()

    if staged_files is False:
        write_report("PROCESS STOPPED: File staging failed.")
        return

    if not staged_files:
        write_report("PROCESS STOPPED: No changes to commit.")
        return
    
    if not check_sensitive_files(staged_files):
        write_report("PROCESS STOPPED: Sensitive files detected.")
        return

    # 10. Commit changes
    if not create_commit(args.message):
        write_report("PROCESS STOPPED: Commit failed.")
        return

    # 11. Push to GitHub
    if not push_to_git(args.branch):
        write_report(
            "PROCESS INCOMPLETE: Commit created, but GitHub push failed."
        )
        print("Commit created, but push failed.")
        return

    # 12. Final report
    write_report("PROCESS COMPLETED SUCCESSFULLY.")
    write_report("=" * 50)

    print("\nGitHub push completed successfully!")
    print(f"Report saved to: {REPORT_FILE.resolve()}")
    

if __name__ == "__main__":
    main()