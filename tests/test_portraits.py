import json
from hashlib import sha256
from pathlib import Path
import tempfile
import unittest

from catalog import checked_portrait


class PortraitChecks(unittest.TestCase):
    def test_public_sources_match_one_to_one(self):
        src = Path(__file__).resolve().parents[1] / 'src'
        pins = json.loads((src / 'portrait-sha256.json').read_bytes())
        pools = json.loads((src / 'pools.json').read_bytes())
        self.assertEqual(len(pins), 427)
        self.assertCountEqual(pins.keys(), (role for group in pools.values() for role in group))
        for digest in pins.values():
            self.assertRegex(digest, '^[0-9a-f]{64}$')

    def test_only_verified_bytes_are_returned(self):
        with tempfile.TemporaryDirectory() as folder:
            photo = Path(folder) / 'portrait.jpg'
            content = b'original example'
            digest = sha256(content).hexdigest()
            photo.write_bytes(content)
            self.assertEqual(checked_portrait(photo, digest), content)
            photo.write_bytes(content + b'x')
            with self.assertRaisesRegex(ValueError, 'pinned gallery'):
                checked_portrait(photo, digest)
