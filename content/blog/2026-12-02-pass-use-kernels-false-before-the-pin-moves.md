---
slug: "2026-12-02-pass-use-kernels-false-before-the-pin-moves"
title: "Pass use_kernels=False before the pin moves"
excerpt: "Transformers 5.25.0 installs kernels and turns Hub kernels on inside from_pretrained. Read the pin, then pass use_kernels=False when you still want last week's load."
date: "2026-12-02"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
categories: ["Python", "Open Source", "Machine Learning"]
tags: ["transformers", "huggingface", "kernels", "how-to"]
readTime: 11
image: "/images/blog/2026-12-02-pass-use-kernels-false-before-the-pin-moves.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-02-pass-use-kernels-false-before-the-pin-moves"
---

Your lockfile still names Transformers 5.24.1, and PyPI already has 5.25.0. A plain upgrade now installs the `kernels` package and turns Hub kernels on inside `from_pretrained`. A Molmo2 video cache can also come back with a different frame count. By the end you can confirm the tag, read the new pin, and pass `use_kernels=False` when you still want last week's load.

I fetched the GitHub release record, both package indexes, and the tag's `setup.py`, `modeling_utils.py`, and `hub_kernels.py` this morning, 2026-12-02. The Python I used for the version print raised `ModuleNotFoundError: No module named 'transformers'`. The load block below is the call to paste into a project that already imports the library.

## Confirm the tag

Open the [v5.25.0 release](https://github.com/huggingface/transformers/releases/tag/v5.25.0) before you edit a pin. The release API returned HTTP 200 this morning. `tag_name` was `v5.25.0`, `draft` was false, `prerelease` was false, and `published_at` was `2026-12-01T18:05:19Z`. The author login on that record is `vasqu`.

The [PyPI page for 5.25.0](https://pypi.org/project/transformers/5.25.0/) matches the JSON at [pypi.org/pypi/transformers/5.25.0/json](https://pypi.org/pypi/transformers/5.25.0/json). That JSON also returned HTTP 200. `version` was `5.25.0`, `yanked` was false, and `requires_python` was `>=3.11.0`. The wheel `transformers-5.25.0-py3-none-any.whl` uploaded at `2026-12-01T18:03:52.131197Z`.

The previous stable JSON, [transformers 5.24.1](https://pypi.org/pypi/transformers/5.24.1/json), has the same `requires_python` floor, `>=3.11.0`. Its wheel uploaded `2026-11-24T16:11:43.459780Z`. This bump does not newly drop 3.10. The new gates are the `kernels` pin and the `huggingface-hub` floor.

## See what the install pulls

In [setup.py at v5.25.0](https://github.com/huggingface/transformers/blob/v5.25.0/setup.py), the hard-dependency list is `install_requires`, and it includes `deps["kernels"]`. The version table above that list has this line:

```text
"kernels>=0.19.1,<0.20",
```

The same table sets `huggingface-hub` to `>=2.4.0,<3.0`. [import_utils.py at the same tag](https://github.com/huggingface/transformers/blob/v5.25.0/src/transformers/utils/import_utils.py) names the same kernels window as constants: `KERNELS_MIN_VERSION = "0.19.1"` and `KERNELS_MAX_VERSION = "0.20.0"`. `is_kernels_available` treats a version as viable when it is at least the minimum and strictly below the maximum.

[setup.py at v5.24.1](https://github.com/huggingface/transformers/blob/v5.24.1/setup.py) tells a different story. Its `install_requires` list runs from `huggingface-hub` through `tqdm` and stops. `kernels` is absent from that list. The version table still has a kernels line, and that line is `kernels>=0.18.2,<0.19`. The extras table uses it. `extras["kernels"]` and `extras["integrations"]` both call `deps_list("kernels", ...)`. The hub floor on that tag is `huggingface-hub>=1.31.0,<3.0`.

The package index says the same thing in `requires_dist`, with the comparison operators flipped. This morning the 5.25.0 JSON had one kernels requirement with no extra marker:

```text
kernels<0.20,>=0.19.1
```

The same pin is repeated on several extras. The line with no extra marker is the one a plain `pip install transformers` uses. The 5.24.1 JSON had no unmarked kernels line. Every kernels line there carried an extra marker, and the range was the older one:

```text
kernels<0.19,>=0.18.2; extra == "kernels"
```

The hub lines matched the two setup files: `huggingface-hub<3.0,>=2.4.0` on 5.25.0, and `huggingface-hub<3.0,>=1.31.0` on 5.24.1. A lock that still names hub 1.x has to move with this bump.

The [kernels package index](https://pypi.org/pypi/kernels/json) this morning listed latest version `0.19.1`, uploaded `2026-11-27T12:53:24.409813Z`, with 53 files. `0.19.2` and `0.20.0` had no files. `0.19.1` sits inside the 5.25.0 pin. A resolver that asks for the newest kernels release inside `>=0.19.1,<0.20` lands on that upload.

[Pull request 47773](https://github.com/huggingface/transformers/pull/47773) is the change the release cites for the new default. GitHub marks it merged at `2026-11-28T12:08:41Z`. The body says it builds on kernels-library pull requests 873, 903, and 927, and that it needs a kernels release. It also checks off compile verification for RoPE, Liger RMS Norm, activations, Mamba, conv1d, and FLA. Copy the version window from `setup.py`, which is the pin the tag actually ships.

The release section "Kernels becomes a default dependency" says `kernels` is a base dependency and is installed with `pip install transformers`. It says kernels are enabled by default in `from_pretrained`, with gains on RMSNorm and RoPE, and that linear-attention models such as Qwen3.5 feel them more. That speed claim is the project's. Measure it on a model you already know before you quote the gain.

The same section also shows an `attn_implementation="flash_attention_2"` example on `Qwen/Qwen3.5-4B`. Leave that line alone unless you already meant to ask for that attention path. The sentence under the example is the one for last week's load: pass `use_kernels=False` to `from_pretrained`.

## Keep last week's load

The default lives in [modeling_utils.py at v5.25.0](https://github.com/huggingface/transformers/blob/v5.25.0/src/transformers/modeling_utils.py#L4224). `from_pretrained` pops the keyword with a missing-value default of `None`:

```python
use_kernels = kwargs.pop("use_kernels", None)
```

A few hundred lines later the same method fills that `None` in. If hub kernels are disabled for the process, it forces `use_kernels = False`, and it warns when the caller passed `True`. If hub kernels are enabled and the caller passed nothing, it sets `use_kernels = True`:

```python
if not _kernels_enabled():  # Default is enabled
    if use_kernels is True:
        logger.warning_once(
            "`use_kernels=True` was requested, but `USE_HUB_KERNELS` disables kernels. "
            "Disabling kernels to respect the environment variable."
        )
    use_kernels = False
elif use_kernels is None:
    use_kernels = True
```

[`_kernels_enabled`](https://github.com/huggingface/transformers/blob/v5.25.0/src/transformers/integrations/hub_kernels.py#L65) is a one-line helper:

```python
def _kernels_enabled() -> bool:
    return is_env_variable_true("USE_HUB_KERNELS", default="YES")
```

[`is_env_variable_true`](https://github.com/huggingface/transformers/blob/v5.25.0/src/transformers/utils/import_utils.py#L149) lowercases the value and treats it as on only when the string is one of `true`, `1`, `y`, `yes`, or `on`. The default argument is `YES`, so an unset variable stays on. `false`, `0`, `no`, and `off` fall outside that tuple, so they leave the helper off. The read happens when `from_pretrained` runs, through `os.getenv`. Set the variable in the process before that call.

After the flag is resolved, the method calls `model.set_use_kernels(...)`. If the flag is true and `is_kernels_available()` is false, that method raises `ValueError` and prints the min and max constants, with an example `pip install kernels==0.19.1`. A normal `pip install transformers==5.25.0` already pulls a kernels release inside that window, so the raise is the partial-install case: a copied tree, a `--no-deps` install, or a kernels package outside `0.19.1` inclusive and `0.20.0` exclusive.

The release's restore line and that branch agree. Pass the flag on the load you already have. The model id below is the one in the release example. The flag is the one the same section names for the previous behavior. The attention argument from that example stays out.

```python
from transformers import AutoModelForCausalLM

model = AutoModelForCausalLM.from_pretrained(
    "Qwen/Qwen3.5-4B",
    use_kernels=False,
)
```

Two scopes, two switches. `use_kernels=False` covers that one call. `USE_HUB_KERNELS=0` covers every load in the process. A later `use_kernels=True` on a single call loses when the variable is off: the method warns and forces false.

The flag changes the load. The package still arrives with the install, because `install_requires` lists `deps["kernels"]`. The extra named `kernels` is a compatibility alias on this tag. The base list already has the dependency. If a run still looks kernelized after you passed false, grep the worker log for the warning quoted above. The variable has to be visible to the process that calls `from_pretrained`.

## Read the lines that change outputs

The kernels default is the load change. The breaking-changes heading on the same release has output changes that the flag does not cover. Read those before you compare a new run to a cache from 5.24.1.

The first one is Molmo2 video frames. The release says `Molmo2VideoProcessor` now samples frames the same way as the Hub processor's `sample_frames`. Its example is 21 frames instead of 19 for a 9.72 second video at 25 fps. It says no code change is required, and that cached results should be regenerated. The bullet names [pull request 51325](https://github.com/huggingface/transformers/pull/51325). If a notebook, a test fixture, or a colleague's job still holds the 19-frame tensor, regenerate it after the bump. Comparing the old tensor to a new forward pass will fail for a reason that sits in the processor, not in your prompt.

The next bullet is the pooling index. The release says Molmo2's image and video processors now compute `image_token_pooling` and `video_token_pooling` per item, with no offset from earlier items in the same call. Code that relied on batch-global offsets must be updated, because the model now applies those offsets. That bullet names [pull request 51309](https://github.com/huggingface/transformers/pull/51309). A loop that added the previous item's token count onto the next index was matching the old processor. After this release that addition happens inside the model.

Read both bullets even when today's script never names Molmo2. A shared cache from another job can still be on the old frame count or the old offset. The kernels flag will not rewrite that cache.

The same heading says sub-processor loading now resolves from the nested processor dict. It adds a public `ProcessorMixin.from_dict` classmethod and deprecates the old non-keyword argument passing. Custom processors or remote code on the old arguments should move to the keyword flow. The bullet names [pull request 50428](https://github.com/huggingface/transformers/pull/50428). Open that pull request before you rewrite a processor.

Further down, the release names a deprecation of tensor parallelism on mixture-of-experts models, [pull request 50897](https://github.com/huggingface/transformers/pull/50897). Open that heading if a training job still shards expert layers with the old plan. The same list also marks a `freeze_encoder` removal, a norm rename, and kernelizable seams in linear attention. The kernels paragraph is one item there. The list keeps going.

## Try the check on your pin

Run this in the environment that will take the bump:

```bash
python3 -c 'import transformers; print(transformers.__version__)'
```

This morning that import raised `ModuleNotFoundError: No module named 'transformers'`. Your print is the one that matters. `5.24.1` means you are on the tag whose `install_requires` stops before `kernels`, and whose hub floor is still `>=1.31.0`. Read the two `setup.py` links above, then the breaking-changes heading, before you change the pin. `5.25.0` means the unmarked `kernels<0.20,>=0.19.1` line is already in that install, and a `from_pretrained` call that omits the flag takes the true branch unless `USE_HUB_KERNELS` is off.

Then print the requirement lines yourself, so the pin you act on is the one the index returns today:

```bash
python3 -c 'import json,urllib.request; info=json.load(urllib.request.urlopen("https://pypi.org/pypi/transformers/5.25.0/json"))["info"]; print(info["version"], info["requires_python"]);
[print(r) for r in info["requires_dist"] if r.startswith("kernels") or r.startswith("huggingface-hub")]'
```

This morning the first kernels line from that filter was the unmarked `kernels<0.20,>=0.19.1`, and the hub line was `huggingface-hub<3.0,>=2.4.0`. If either line has moved when you run it, stop and read the release again before you copy the flag into a script.

Add `use_kernels=False` to the `from_pretrained` call you already have. If that process should stay on the old path for every model, export `USE_HUB_KERNELS=0` in the same environment that starts the worker. After the bump, regenerate any Molmo2 video cache you still compare to a 5.24.1 run. The frame-count example on the release is the reason: 21 frames where a saved tensor still has 19.
