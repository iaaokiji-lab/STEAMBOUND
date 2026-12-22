"""Checkpoint de QA: distingue snapshot persistido da simulação já retomada."""
FIELDS = ("mapId", "nextWave", "towers", "scrap", "integrity")
TOWER_IDENTITY = ("slot", "type", "level", "spec", "invested", "modules", "priority", "manual")


def assert_persisted(page, expected):
    current = page.evaluate("SB.Save.data.run")
    for key in FIELDS:
        assert current[key] == expected[key], ("snapshot", key, current[key], expected[key])


def assert_resumed(page, expected):
    # startRun faz autosave síncrono antes do loop avançar.
    assert_persisted(page, expected)
    live = page.evaluate("SB.App.game.serialize()")
    for key in ("mapId", "nextWave", "scrap", "integrity"):
        assert live[key] == expected[key], ("live", key, live[key], expected[key])
    def identities(towers):
        return [{key: tower.get(key) for key in TOWER_IDENTITY} for tower in towers]
    assert identities(live["towers"]) == identities(expected["towers"]), ("live towers",live["towers"],expected["towers"])
