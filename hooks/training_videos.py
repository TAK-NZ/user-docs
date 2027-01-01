"""Shows the training videos listed in training-videos.yml.

In a page, <!-- videos --> becomes the whole library and <!-- video: id --> one video.
"""

import os
import re
from html import escape

import yaml
from mkdocs.exceptions import PluginError

FILES = "assets/videos/training"


def _load(config):
    root = os.path.dirname(config["config_file_path"])
    with open(os.path.join(root, "training-videos.yml"), encoding="utf-8") as f:
        return yaml.safe_load(f)


def _card(data, client, video, root, label=None):
    version = video[client]
    base = f'{root}{FILES}/{version["file"]}'
    text = f"<strong>{escape(label or video['title'])}</strong>"
    if not label:
        text += f"<span>{escape(video['summary'])}</span>"
    return (
        f'<a class="tak-vcard tak-vshape-{data["clients"][client]["shape"]}" data-client="{client}" href="{base}.mp4">'
        f'<span class="tak-vthumb"><img class="off-glb" src="{base}.jpg" alt="" loading="lazy">'
        f'<span class="tak-vplay"></span><span class="tak-vlen">{version["length"]}</span></span>'
        f"{text}</a>"
    )


def _switcher(data, clients):
    buttons = "".join(
        f'<button type="button" data-pick="{c}">{escape(data["clients"][c]["label"])}</button>'
        for c in data["clients"]
        if c in clients
    )
    return f'<div class="tak-vswitch" role="group" aria-label="Show videos for">{buttons}</div>'


def on_pre_build(config):
    # In CI every listed file must have been downloaded, or the site would ship broken videos.
    if not os.environ.get("CI"):
        return
    data = _load(config)
    missing = [
        f"{video[client]['file']}.{ext}"
        for group in data["groups"]
        for video in group["videos"]
        for client in data["clients"]
        if client in video
        for ext in ("mp4", "jpg")
        if not os.path.isfile(os.path.join(config["docs_dir"], FILES, f"{video[client]['file']}.{ext}"))
    ]
    if missing:
        raise PluginError(f"Training video files missing from the release download: {', '.join(missing)}")


def on_page_markdown(markdown, page, config, **kwargs):
    if "<!-- video" not in markdown:
        return markdown
    data = _load(config)
    root = "../" * page.url.count("/")
    videos = {v["id"]: v for g in data["groups"] for v in g["videos"]}

    def clients_of(video):
        return [c for c in data["clients"] if c in video]

    def library(_):
        used = {c for v in videos.values() for c in clients_of(v)}
        out = [f'<div class="tak-videos">{_switcher(data, used)}</div>', ""]
        for group in data["groups"]:
            cards = "".join(_card(data, c, v, root) for v in group["videos"] for c in clients_of(v))
            out += [f"## {group['group']}", "", f'<div class="tak-videos tak-vgrid">{cards}</div>', ""]
        return "\n".join(out)

    def single(match):
        video = videos.get(match.group(1))
        if not video:
            raise PluginError(f"{page.file.src_uri}: no training video called {match.group(1)!r}")
        clients = clients_of(video)
        cards = "".join(_card(data, c, video, root, f"Watch: {video['title']}") for c in clients)
        return f'<div class="tak-videos tak-vsingle">{cards}{_switcher(data, clients)}</div>'

    markdown = re.sub(r"<!-- videos -->", library, markdown)
    return re.sub(r"<!-- video: ([a-z0-9-]+) -->", single, markdown)
