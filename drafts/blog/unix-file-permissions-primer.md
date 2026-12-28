# Unix File Permissions, Explained

*A practical guide to `rwx`, octal modes, ownership, `chmod`, and `umask`—with the file-vs-directory distinction that makes the model click.*

When I need to understand a “Permission denied” error, I start with two questions: **which identity is accessing this path, and what operation is it trying to perform?** Unix-like permissions answer those questions with an owner, a group, everyone else, and a small set of read/write/execute bits. The model is compact; the details are easier once we distinguish files from directories.

File permissions are an essential layer to the filesystem taxonomy within Unix-based operating systems (ex: macOS, Linux distros, etc). If you've ever run `ls -la` then you're sure to have seen them in the leftmost column of the tabular output. When files, such as shell scripts, are not executable; the typical fix is to run `chmod +x {file}` which is fairly self-explanatory but only really scratches the surface of what's happening past "makes a file executable".

## The three permission classes

Every file-system object has an owner and an associated group. The ordinary permission bits describe three classes:

- **User (`u`)**: the file’s owner.
- **Group (`g`)**: users who qualify through the file’s group membership.
- **Others (`o`)**: everyone who is neither the owner nor in the matching group.

For a traditional mode-bit check, the system applies the matching class—owner first, then group, otherwise others. Extended ACLs can add nuance, so this is the basic model rather than a complete account of every system’s access controls.

Each class gets some combination of **read (`r`)**, **write (`w`)**, and **execute (`x`)**. A dash means that permission is absent. Crucially, those letters mean different things for a regular file and a directory.

| Permission | Regular file | Directory |
|---|---|---|
| `r` | Read the file’s contents | List the directory’s names |
| `w` | Modify the file’s contents | Create, remove, or rename directory entries (normally together with `x`) |
| `x` | Execute the file, if it is a runnable format | Search/traverse: resolve names and reach entries by path |

A directory’s `x` bit is often the surprising one. Read permission can let you see names, but without search permission you generally cannot look up those names or access entries through the directory. Conversely, changing a file’s contents is controlled by the file’s write bit, while deleting or renaming its name is principally controlled by write/search permission on its parent directory. Sticky-directory rules, ACLs, and other system controls can further limit that behavior.

## Reading `ls -l`

A long listing puts the file type and nine basic permissions at the start of each row. For example:

```text
-rw-r-----  1 maya  engineering  1842  Dec 12 09:00  report.txt
```

The first character identifies the object type (`-` regular file, `d` directory, `l` symbolic link are common). The next nine characters are three triplets, in order: **owner**, **group**, **others**. So `rw-r-----` means Maya can read and write; members of the file’s group can read; others have no listed permissions.

Use `ls -l report.txt` to inspect a file. Use `ls -ld project/` to inspect the directory itself; `ls -l project/` instead lists its contents. The fields after the permissions commonly include link count, owner, group, size, modification time, and name. Long-listing details and any trailing ACL/attribute indicators can vary by implementation, so treat unfamiliar markers as a prompt to consult that system’s `ls` and ACL documentation.

## The same bits in octal

Each triplet is one octal digit. The values are added within that triplet:

```text
read = 4    write = 2    execute/search = 1
```

For example, `rw-` is `4 + 2 = 6`; `r-x` is `4 + 1 = 5`; and `rwx` is `4 + 2 + 1 = 7`. Write the owner, group, and others digits in that order:

```text
rw-r-----  = 640
rwxr-x---  = 750
```

Thus `640` grants the owner read/write, the group read, and others nothing. `750` grants the owner all three permissions, the group read/search, and others nothing. These three digits describe the ordinary permission triplets; special mode bits are outside this primer’s scope.

## Inspect first, then change only what you mean

`ls -l` and `ls -ld` show the mode and ownership names. `id` shows your current user and group identities, and `umask` prints the current shell’s creation mask. `stat path` can show detailed metadata, but its output and options differ between GNU/Linux and BSD/macOS—check the local manual page before scripting against it.

`chmod` changes permission bits. A numeric mode sets the three basic triplets explicitly:

```sh
chmod 640 report.txt       # owner rw, group r, others none
chmod 700 private-dir      # owner only; useful for a private directory
```

Symbolic modes are often clearer when you want to make a small change without replacing unrelated bits:

```sh
chmod u+x deploy.sh        # add execute for the owner
chmod g-w shared.txt       # remove group write
chmod u=rw,g=r,o= notes.txt  # set owner/group explicitly; clear others
```

Here `u`, `g`, `o`, and `a` mean owner, group, others, and all classes; `+` adds, `-` removes, and `=` sets the selected class to exactly the listed permissions. If a script should be runnable by its owner, `chmod u+x script.sh` is more precise than blindly setting `755`. Be cautious with recursive changes: applying one mode to an entire tree can accidentally make data files executable or remove needed directory search bits.

`chown` changes ownership, not the `rwx` triplets. For example, `sudo chown maya report.txt` changes the owner where you have the required privilege. Use `chgrp engineering report.txt` to change the group where permitted. Many systems also accept `chown maya:engineering report.txt` to set both at once, but check the local `chown` manual for syntax and privilege details. Ownership matters because it determines which permission triplet is considered.

## How `umask` shapes new files

`umask` is a **mask**, not ordinary arithmetic subtraction: bits set in the mask are cleared from the mode requested by the program creating a file. POSIX specifies that the mask affects the initial permissions of subsequently created files; the requested mode comes from the creating operation, so applications can choose more restrictive permissions themselves.

A common example is `umask 022`. With the often-used creation modes `0666` for regular files and `0777` for directories, that produces `0644` (`rw-r--r--`) files and `0755` (`rwxr-xr-x`) directories. Directories need search permission for normal traversal; regular files are not made executable merely by default. `umask 027` with those requested modes yields `0640` files and `0750` directories.

Run `umask` to inspect the current value; `umask 027` changes it for subsequent creations by the current shell and its children. Defaults vary across systems, shells, services, and applications, and ACLs may also affect the resulting access. Don’t assume a particular umask without checking the process that created the file.

## A dependable troubleshooting order

When access fails, I check the path one step at a time: `ls -l` on the target, `ls -ld` on its parent directories, and `id` for the identity and groups in effect. Then I decide whether the operation needs file read/write/execute or directory read/write/search, and make the narrowest change that addresses that need. A permission bit is one part of access control—not a promise that an operation will succeed: ACLs, read-only mounts, file-system attributes, and other platform controls can still matter.

### References

- [POSIX.1-2024: File Access Permissions](https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap04.html#tag_04_07) — portable baseline and extended-access-control caveat.
- [POSIX.1-2024: `chmod`](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/chmod.html) — mode bits and symbolic/numeric forms.
- [POSIX.1-2024: `umask`](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/umask.html) — creation-mask behavior.
- [POSIX.1-2024: `ls`](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/ls.html) and [`chown`](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/chown.html) — standard utility behavior.
- [GNU Coreutils: Structure of File Mode Bits](https://www.gnu.org/software/coreutils/manual/html_node/Mode-Structure.html) and [Numeric Modes](https://www.gnu.org/software/coreutils/manual/html_node/Numeric-Modes.html) — practical explanation and examples.
- [Apple: Set a custom umask in macOS](https://support.apple.com/en-ug/101914) — macOS-specific context for POSIX permissions and ACLs.

POSIX claims are labeled as the portable baseline; command output, ACL markers, `stat` flags, default masks, and ownership syntax are implementation-dependent as noted above.
