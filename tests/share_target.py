"""Capture a user-initiated share locally without sending mail or opening WhatsApp."""
def share_target(page, button='#send'):
    return page.locator(button).evaluate("""button => {
      let destination
      const open = window.open
      try {
        window.open = url => { destination = url }
        button.click()
        return destination
      } finally {
        window.open = open
      }
    }""")
