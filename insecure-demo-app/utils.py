# WARNING: Intentionally insecure code for testing a static security scanner. Do not use.
import os
import pickle
import random
import subprocess

import requests
import yaml

CACHE_FILE = "/tmp/cache.txt"


def ping_host(hostname):
    cmd = f"ping -c 1 {hostname}"
    return subprocess.call(cmd, shell=True)


def delete_file(filename):
    os.system("rm " + filename)


def load_session(data):
    return pickle.loads(data)


def load_config(text):
    return yaml.load(text)


def generate_reset_token():
    return str(random.randint(100000, 999999))


def fetch_url(url):
    return requests.get(url, verify=False, timeout=10)


def save_to_cache(content):
    with open(CACHE_FILE, "w") as f:
        f.write(content)
