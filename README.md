# Loeppky family website

This is the GitHub Pages preview of the static website currently served by the
`loeppky.com` S3 bucket. The preview is at
[loeppkyfamily.github.io/loeppky.com](https://loeppkyfamily.github.io/loeppky.com/).

## Reviewing the preview

- [Family homepage](https://loeppkyfamily.github.io/loeppky.com/home/index.html)
- [Mitchell's page](https://loeppkyfamily.github.io/loeppky.com/mitchell/)
- [Steve's page](https://loeppkyfamily.github.io/loeppky.com/steven/)
- [Motion Studios](https://loeppkyfamily.github.io/loeppky.com/motionstudios/Home_Page.html)

The `site/` directory preserves the imported S3 paths. Links between imported
pages and assets use relative paths so they can work under the GitHub project
prefix and at the domain root. The preview carries forward the site's
non-indexing intent with `robots.txt` and HTML robots metadata.

Some large videos have smaller preview copies at the original paths to fit
GitHub Pages limits. The S3 bucket holds the originals. Server-side PHP, logs,
database exports, and other administrative files are outside the preview.
GitHub Pages serves static files.

## Publishing

Pushes to `main` publish the `site/` directory through GitHub Actions. The
production website remains on S3 during review. A later DNS cutover should
preserve Google Workspace mail records, the blog subdomains, and
`lummi.loeppky.com`.
