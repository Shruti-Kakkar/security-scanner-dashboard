const FIX_ADVICE: Record<string, string> = {
  B104: 'Bind to 127.0.0.1 unless the service must be reachable from other machines. If it must, put it behind a reverse proxy and a firewall.',
  B105: 'Load secrets from environment variables or a secrets manager instead of writing them in source code.',
  B108: 'Use the tempfile module (for example tempfile.NamedTemporaryFile) to create unique temporary files with safe permissions.',
  B201: 'Never run with debug=True in production. Read the setting from configuration and default to off.',
  B301: 'Do not unpickle data from untrusted sources. Use a data-only format such as JSON.',
  B307: 'Do not eval user input. Use ast.literal_eval for simple literals, or a dedicated parser.',
  B311: 'Use the secrets module (for example secrets.token_urlsafe) for tokens, passwords and keys.',
  B324: 'Hash passwords with a slow, salted algorithm such as bcrypt, scrypt or Argon2.',
  B403: 'Make sure pickle is only ever used on trusted data. Prefer JSON for data exchange.',
  B404: 'Review every subprocess call: pass arguments as a list and never combine shell=True with user input.',
  B501: 'Remove verify=False so TLS certificates are checked.',
  B506: 'Use yaml.safe_load, which only creates plain data types.',
  B602: 'Pass the command as a list of arguments and drop shell=True.',
  B605: 'Use subprocess with an argument list, or a Python API such as os.remove, instead of a shell command.',
  B608: 'Use parameterized queries, for example conn.execute("... WHERE name = ?", (name,)).',
};

export function fixAdviceFor(ruleId: string): string | null {
  return FIX_ADVICE[ruleId] ?? null;
}