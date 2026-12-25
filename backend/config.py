import os
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(BASE_DIR)
DATABASE_PATH = os.environ.get("BDDO_DATABASE", os.path.join(BASE_DIR, "database", "bddo_dev.db"))
DATA_DIR = os.path.join(PROJECT_ROOT, "data", "processed")
DICTIONARY_DIR = os.path.join(PROJECT_ROOT, "data", "data_dictionary")
