import { chromium } from 'playwright'

const BASE_URL = 'http://localhost:5173'
const results = []
const consoleErrors = []

function pass(name) {
  results.push({ name, status: 'PASS' })
  console.log(`  ✓ ${name}`)
}

function fail(name, reason) {
  results.push({ name, status: 'FAIL', reason })
  console.log(`  ✗ ${name}: ${reason}`)
}

async function testNavigation(page) {
  console.log('\n📍 Navigation Tests')

  const navLinks = [
    { label: 'Simulation', href: '#simulation', heading: 'Your Data Is Travelling' },
    { label: 'How It Works', href: '#how-it-works', heading: 'Invisible → Visible' },
    { label: 'Behind the Prompt', href: '#prompt-engineering', heading: 'Behind the Prompt' },
    { label: 'Impact', href: '#impact', heading: 'Why Should We Care?' },
  ]

  for (const link of navLinks) {
    await page.goto(BASE_URL)
    await page.waitForLoadState('networkidle')

    const navLink = page.locator(`nav a[href="${link.href}"]`).first()
    if (await navLink.count() === 0) {
      fail(`Nav link "${link.label}" exists`, 'Link not found')
      continue
    }

    await navLink.click()
    await page.waitForTimeout(600)

    const section = page.locator(`section${link.href.replace('#', '#')}`)
    const heading = page.getByRole('heading', { name: link.heading })
    const headingVisible = await heading.isVisible()

    if (headingVisible) {
      pass(`Nav "${link.label}" scrolls to section with heading "${link.heading}"`)
    } else {
      fail(`Nav "${link.label}" scrolls to section`, `Heading "${link.heading}" not visible`)
    }
  }

  // Hero CTA buttons
  await page.goto(BASE_URL)
  await page.waitForLoadState('networkidle')

  const exploreBtn = page.getByRole('link', { name: /Explore the Journey/i })
  if (await exploreBtn.isVisible()) {
    await exploreBtn.click()
    await page.waitForTimeout(600)
    const simHeading = page.getByRole('heading', { name: 'Your Data Is Travelling' })
    if (await simHeading.isVisible()) {
      pass('Hero "Explore the Journey" button navigates to simulation')
    } else {
      fail('Hero "Explore the Journey" button', 'Simulation section not visible')
    }
  } else {
    fail('Hero "Explore the Journey" button', 'Button not visible')
  }

  await page.goto(BASE_URL)
  const howItWorksBtn = page.getByRole('link', { name: /How It Works/i }).first()
  if (await howItWorksBtn.isVisible()) {
    await howItWorksBtn.click()
    await page.waitForTimeout(600)
    const heading = page.getByRole('heading', { name: 'Invisible → Visible' })
    if (await heading.isVisible()) {
      pass('Hero "How It Works" button navigates to concept section')
    } else {
      fail('Hero "How It Works" button', 'Section not visible')
    }
  }
}

async function testSimulationControls(page) {
  console.log('\n🎮 Simulation Control Tests')

  await page.goto(BASE_URL)
  await page.locator('#simulation').scrollIntoViewIfNeeded()
  await page.waitForTimeout(300)

  // Input field
  const input = page.getByRole('textbox', { name: /Enter your action/i })
  if (await input.isVisible()) {
    await input.fill('Open a website')
    const value = await input.inputValue()
    if (value === 'Open a website') {
      pass('Simulation input accepts text')
    } else {
      fail('Simulation input', `Expected "Open a website", got "${value}"`)
    }
  } else {
    fail('Simulation input', 'Input not visible')
  }

  // Start journey
  const startJourney = page.getByRole('button', { name: /START JOURNEY/i })
  if (await startJourney.isVisible()) {
    await startJourney.click()
    await page.waitForTimeout(500)

    const stageText = page.locator('text=/Stage \\d+ of 9/')
    if (await stageText.isVisible()) {
      pass('START JOURNEY begins simulation (stage indicator visible)')
    } else {
      fail('START JOURNEY', 'Stage indicator not visible after start')
    }
  } else {
    fail('START JOURNEY button', 'Button not visible')
  }

  // Pause
  const pauseBtn = page.getByRole('button', { name: /Pause simulation/i })
  if (await pauseBtn.isVisible()) {
    await pauseBtn.click()
    await page.waitForTimeout(300)

    const resumeBtn = page.getByRole('button', { name: /Resume simulation/i })
    if (await resumeBtn.isVisible()) {
      pass('Pause button shows Resume button')
    } else {
      fail('Pause button', 'Resume button not shown after pause')
    }

    // Resume
    await resumeBtn.click()
    await page.waitForTimeout(300)
    if (await pauseBtn.isVisible()) {
      pass('Resume button restores Pause button')
    } else {
      fail('Resume button', 'Pause button not restored after resume')
    }
  } else {
    fail('Pause button', 'Not visible during simulation')
  }

  // Speed controls
  for (const speed of ['0.5x', '2x']) {
    const speedBtn = page.getByRole('button', { name: `Set speed to ${speed}` })
    if (await speedBtn.isVisible()) {
      await speedBtn.click()
      const pressed = await speedBtn.getAttribute('aria-pressed')
      if (pressed === 'true') {
        pass(`Speed control "${speed}" activates`)
      } else {
        fail(`Speed control "${speed}"`, 'Not marked as pressed')
      }
    } else {
      fail(`Speed control "${speed}"`, 'Button not found')
    }
  }

  // Reset
  const resetBtn = page.getByRole('button', { name: /Reset simulation/i })
  if (await resetBtn.isVisible()) {
    await resetBtn.click()
    await page.waitForTimeout(300)

    const stageZero = page.locator('text=Stage 0 of 9')
    if (await stageZero.isVisible()) {
      pass('Reset returns simulation to initial state')
    } else {
      fail('Reset button', 'Stage not reset to 0')
    }
  } else {
    fail('Reset button', 'Not visible')
  }
}

async function testExplanationPanel(page) {
  console.log('\n📖 Explanation Panel Tests')

  await page.goto(BASE_URL)
  await page.locator('#simulation').scrollIntoViewIfNeeded()

  const startBtn = page.getByRole('button', { name: /START JOURNEY/i })
  await startBtn.click()
  await page.waitForTimeout(400)

  const explanationPanel = page.locator('text=WHAT IS HAPPENING?')
  if (await explanationPanel.isVisible()) {
    pass('Explanation panel visible during simulation')
  } else {
    fail('Explanation panel', 'Not visible during simulation')
  }

  const techToggle = page.getByRole('button', { name: /Technical Explanation/i })
  if (await techToggle.isVisible()) {
    await techToggle.click()
    await page.waitForTimeout(200)
    const expanded = await techToggle.getAttribute('aria-expanded')
    if (expanded === 'true') {
      pass('Technical Explanation toggle expands content')
    } else {
      fail('Technical Explanation toggle', 'Not expanded after click')
    }
  } else {
    fail('Technical Explanation toggle', 'Not found')
  }
}

async function testNetworkStats(page) {
  console.log('\n📊 Network Stats Tests')

  await page.goto(BASE_URL)
  await page.locator('#simulation').scrollIntoViewIfNeeded()

  const disclaimer = page.locator('text=/Simulation values are generated for educational purposes/')
  if (await disclaimer.isVisible()) {
    pass('Simulation disclaimer is displayed')
  } else {
    fail('Simulation disclaimer', 'Not visible')
  }

  const statLabels = ['PACKETS', 'HOPS', 'LATENCY', 'PACKET LOSS']
  for (const label of statLabels) {
    const stat = page.locator(`text=${label}`).first()
    if (await stat.isVisible()) {
      pass(`Stat label "${label}" is visible`)
    } else {
      fail(`Stat label "${label}"`, 'Not visible')
    }
  }
}

async function testContentSections(page) {
  console.log('\n📄 Content Section Tests')

  await page.goto(BASE_URL)
  await page.waitForLoadState('networkidle')

  const sections = [
    { id: '#simulation', text: 'Your Data Is Travelling' },
    { id: '#how-it-works', text: 'Invisible → Visible' },
    { id: '#prompt-engineering', text: 'Behind the Prompt' },
    { id: '#impact', text: 'Why Should We Care?' },
  ]

  for (const section of sections) {
    const el = page.locator(`section${section.id}`)
    if (await el.count() > 0) {
      pass(`Section ${section.id} exists`)
    } else {
      fail(`Section ${section.id}`, 'Not found in DOM')
    }
  }

  // Prompt engineering content
  const promptV1 = page.locator('text=PROMPT V1')
  const promptV2 = page.locator('text=PROMPT V2')
  const finalPrompt = page.locator('text=FINAL PROMPT')

  if (await promptV1.isVisible()) pass('Prompt V1 card visible')
  else fail('Prompt V1 card', 'Not visible')

  if (await promptV2.isVisible()) pass('Prompt V2 card visible')
  else fail('Prompt V2 card', 'Not visible')

  if (await finalPrompt.isVisible()) pass('Final Prompt card visible')
  else fail('Final Prompt card', 'Not visible')

  // Invisible to visible cards
  for (const card of ['INVISIBLE', 'PROCESSED', 'TRAVELING', 'VISIBLE']) {
    const cardEl = page.locator(`text=${card}`).first()
    if (await cardEl.isVisible()) {
      pass(`Concept card "${card}" visible`)
    } else {
      fail(`Concept card "${card}"`, 'Not visible')
    }
  }

  // Footer
  const footerDisclaimer = page.locator('text=/simulated for educational purposes/i').last()
  if (await footerDisclaimer.isVisible()) {
    pass('Footer disclaimer visible')
  } else {
    fail('Footer disclaimer', 'Not visible')
  }
}

async function testFullSimulationCompletion(page) {
  console.log('\n🏁 Full Simulation Completion Test (2x speed)')

  await page.goto(BASE_URL)
  await page.locator('#simulation').scrollIntoViewIfNeeded()

  // Set 2x speed for faster test
  await page.getByRole('button', { name: 'Set speed to 2x' }).click()

  await page.getByRole('button', { name: /START JOURNEY/i }).click()

  // Wait for completion (max 30s at 2x speed - total ~12s of stage durations)
  try {
    await page.locator('text=DATA DELIVERED').waitFor({ timeout: 30000 })
    pass('Simulation completes and shows DATA DELIVERED')

    const completeStats = page.locator('text=Total packets:')
    if (await completeStats.isVisible()) {
      pass('Completion stats displayed')
    } else {
      fail('Completion stats', 'Not displayed')
    }
  } catch {
    fail('Simulation completion', 'DATA DELIVERED not shown within 30s')
  }
}

async function testMobileMenu(page) {
  console.log('\n📱 Mobile Navigation Test')

  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto(BASE_URL)
  await page.waitForLoadState('networkidle')

  const menuBtn = page.getByRole('button', { name: /Open menu/i })
  if (await menuBtn.isVisible()) {
    await menuBtn.click()
    await page.waitForTimeout(300)

    const simLink = page.locator('nav a[href="#simulation"]').last()
    if (await simLink.isVisible()) {
      pass('Mobile menu opens and shows nav links')
      await simLink.click()
      await page.waitForTimeout(600)
      const heading = page.getByRole('heading', { name: 'Your Data Is Travelling' })
      if (await heading.isVisible()) {
        pass('Mobile nav link navigates correctly')
      } else {
        fail('Mobile nav link', 'Did not navigate to simulation')
      }
    } else {
      fail('Mobile menu', 'Nav links not visible after opening')
    }
  } else {
    fail('Mobile menu button', 'Not visible at mobile viewport')
  }

  await page.setViewportSize({ width: 1280, height: 800 })
}

async function main() {
  console.log('🧪 InvisibleNet Application Test Suite')
  console.log('='.repeat(50))

  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext()
  const page = await context.newPage()

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text())
    }
  })

  page.on('pageerror', (err) => {
    consoleErrors.push(err.message)
  })

  try {
    await page.goto(BASE_URL)
    await page.waitForLoadState('networkidle')
    pass('Application loads at localhost:5173')
  } catch (err) {
    fail('Application load', err.message)
    console.log('\n❌ Cannot connect to dev server. Run: npm run dev')
    await browser.close()
    process.exit(1)
  }

  await testNavigation(page)
  await testContentSections(page)
  await testSimulationControls(page)
  await testExplanationPanel(page)
  await testNetworkStats(page)
  await testFullSimulationCompletion(page)
  await testMobileMenu(page)

  await browser.close()

  // Summary
  console.log('\n' + '='.repeat(50))
  const passed = results.filter((r) => r.status === 'PASS').length
  const failed = results.filter((r) => r.status === 'FAIL').length

  console.log(`\n📋 Results: ${passed} passed, ${failed} failed out of ${results.length} tests`)

  if (failed > 0) {
    console.log('\n❌ Failed tests:')
    results.filter((r) => r.status === 'FAIL').forEach((r) => {
      console.log(`   • ${r.name}: ${r.reason}`)
    })
  }

  if (consoleErrors.length > 0) {
    console.log('\n⚠️  Console errors detected:')
    consoleErrors.forEach((e) => console.log(`   • ${e}`))
  } else {
    console.log('\n✅ No console errors detected')
  }

  console.log('\n' + (failed === 0 && consoleErrors.length === 0 ? '✅ ALL TESTS PASSED' : '❌ SOME TESTS FAILED'))
  process.exit(failed > 0 || consoleErrors.length > 0 ? 1 : 0)
}

main()
