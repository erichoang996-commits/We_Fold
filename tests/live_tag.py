"""Check the deployed Google tag in Chrome. Never submit test traffic to Analytics."""
from shutil import which
from markets import check_pages
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright

SITE = 'https://kitafold.com/'
STREAM = 'G-R8XEL5Q5TQ'
CONTAINER = 'GTM-NRD95GT2'


def check(browser):
    context = browser.new_context(reduced_motion='reduce', service_workers='block')
    page = context.new_page()
    statuses, events = {}, []

    def inspect(response):
        url = urlsplit(response.url)
        if url.hostname == 'www.googletagmanager.com':
            key = parse_qs(url.query).get('id', [''])[0]
            if key in (STREAM, CONTAINER):
                statuses[key] = response.status

    def intercept(route):
        request = route.request
        url = urlsplit(request.url)
        # Permit only site assets and the scripts loaded by the public tag.
        if request.method == 'GET' and url.scheme == 'https':
            if url.hostname == 'kitafold.com':
                return route.continue_()
            if url.hostname == 'www.googletagmanager.com' and request.resource_type == 'script':
                return route.continue_()
        if url.path.endswith('/collect'):
            for body in (request.post_data or '').splitlines() or ['']:
                params = {**parse_qs(url.query), **parse_qs(body)}
                events.append((params.get('tid', [''])[0], params.get('en', [''])[0]))
            return route.fulfill(status=204, headers={'Access-Control-Allow-Origin':'*'})
        return route.abort()

    context.route('**/*', intercept)
    page.on('response', inspect)
    page.goto(SITE, wait_until='domcontentloaded', timeout=30000)
    page.wait_for_selector('dialog[open] .reel video', timeout=15000)
    page.click('dialog[open] #close')
    page.wait_for_selector('#analytics-choice', timeout=25000)
    assert page.locator('head > script[src*="googletagmanager.com/"]').count() == 1
    assert not events, 'Unexpected collection before opt-in'
    assert not any(c['name'].startswith('_ga') for c in context.cookies(SITE))
    page.click('[data-choice=yes]')
    page.wait_for_timeout(7000)
    views = events.count((STREAM, 'page_view'))
    print(f'::notice::Chrome on kitafold.com. GTM HTTP {statuses.get(CONTAINER, "n/a")}. '
          f'No collection before consent. Intercepted {views} page_view for {STREAM} after consent.')
    if statuses.get(CONTAINER) != 200:
        print(f'::warning::Check GTM availability. GA4 fallback status {statuses.get(STREAM, "n/a")}.')
    assert views == 1, 'Expected one GA4 page_view for the configured data stream'
    context.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        chrome = pw.chromium.launch(executable_path=which('google-chrome') or which('chromium'))
        try:
            check(chrome)
            check_pages(pw.request.new_context())
        finally:
            chrome.close()
