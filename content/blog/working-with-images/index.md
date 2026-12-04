+++
title = "My Working with images"
date = 2026-08-24
description = "Sample page on the use of images in the Zola Volks-Typo theme"
[taxonomies]
categories = ["Design", "Volks-Typo", "Theme"]
tags = ["Volks-Typo", "Web Design", "HowTo"]
[extra]
excerpt = "While using the Volks-Typo theme I noticed the new component structure, introduced in Zola v0.23.0, also affected the built-in function `resize_images` use of images."
image = "/img/bauhaus-dessau.webp"
+++

# Working with images in the Volks-Typo theme

While using the Volks-Typo theme I noticed the new component structure, introduced in Zola v0.23.0, also affected the built-in function `resize_images` use of images.

Two important syntax changes:
- shortcodes use the component syntax `{% raw %}{% component image(...) %} ... {% endcomponent image %}{% endraw %}`
- the markdown syntax changed to `{% raw %}{{< image ... />}}{% endraw %}`

## Working with Images

The Volks-Typo theme ships one `image` shortcode for resized images. It takes the
same sizing options as Zola's built-in `resize_image()` (`width`, `height`, `op`,
`format`).

A **colocated** image (a file sitting next to this post's `index.md`) — pass
`page` so the theme can find it inside the post's bundle:

{{< image path="geometric-shapes.webp" page width={640} op="fit_width" alt="Bauhaus geometric shapes" />}}

A **static** image (anything under `static/`) — use a leading slash and omit
`page`:

{{< image path="/img/bauhaus-sunset.webp" width={640} op="fit_width" alt="Bauhaus sunset" />}}

Add a `caption` to wrap the image in a `<figure>` with a `<figcaption>`:

{{< image path="geometric-shapes.webp" page width={640} op="fit_width" alt="Bauhaus geometric shapes" caption="Colocated image rendered through the image shortcode." />}}

### Alignment

The `image` shortcode takes an `align` parameter — `left`, `center`, or `right`.
A plain image defaults to `left` (like a raw markdown image); a figure (with a
caption) defaults to `center`.

{{< image path="/img/bauhaus-sunset.webp" width={200} align="center" alt="Centered" />}}

{{< image path="/img/bauhaus-sunset.webp" width={200} align="right" alt="Right-aligned" />}}

{{< image path="/img/bauhaus-sunset.webp" width={200} align="left" caption="A left-aligned figure." alt="Left-aligned figure" />}}

## Before / after slider

Drag the round handle to compare two images. Set the opening position with
`start` (a percentage), and label each side with `label_before` / `label_after`
(the "before" image shows on the left, the "after" image on the right).

By default the slider uses the before image's own proportions:

```
{% raw %}{{< before_after before="/img/bauhaus-sunset.webp" after="/img/bauhaus-dessau.webp" start={35} label_before="Sunset" label_after="Dessau" />}}{% endraw %}
```

{{< before_after before="/img/bauhaus-sunset.webp" after="/img/bauhaus-dessau.webp" start={35} label_before="Sunset" label_after="Dessau" />}}

Set `width` to show a smaller slider (it stays sharp — images render at 2×):

```
{% raw %}{{< before_after before="/img/bauhaus-sunset.webp" after="/img/bauhaus-dessau.webp" width={400} start={35} label_before="Sunset" label_after="Dessau" />}}{% endraw %}
```

{{< before_after before="/img/bauhaus-sunset.webp" after="/img/bauhaus-dessau.webp" width={400} start={35} label_before="Sunset" label_after="Dessau" />}}

Set `ratio` to crop to a fixed aspect (e.g. `16/9`):

```
{% raw %}{{< before_after before="/img/bauhaus-sunset.webp" after="/img/bauhaus-dessau.webp" ratio="16/9" start={35} label_before="Sunset" label_after="Dessau" />}}{% endraw %}
```

{{< before_after before="/img/bauhaus-sunset.webp" after="/img/bauhaus-dessau.webp" ratio="16/9" start={35} label_before="Sunset" label_after="Dessau" />}}

## Before / current / after slider

For three stages, `before_current_after` stacks three images with two handles —
before | current | after. `start` positions the first (before) handle and
`start_current` the second; the before handle can never pass the current one.

```
{% raw %}{{< before_current_after before="/img/bauhaus-1919.webp" current="/img/bauhaus-dessau.webp" after="/img/bauhaus-sunset.webp" start={33} start_current={66} label_before="1919" label_current="Dessau" label_after="Sunset" />}}{% endraw %}
```

{{< before_current_after before="/img/bauhaus-1919.webp" current="/img/bauhaus-dessau.webp" after="/img/bauhaus-sunset.webp" start={33} start_current={66} label_before="1919" label_current="Dessau" label_after="Sunset" />}}

---

*This post demonstrates the core principles of the Volks-Typo theme in action, showing how historical design languages can inform contemporary digital experiences.*
