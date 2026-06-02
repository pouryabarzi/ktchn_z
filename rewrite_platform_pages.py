from pathlib import Path

root = Path(__file__).parent
nav_primary = """        <div class=\"nav-links\">\n          <a href=\"index.html\">Home</a>\n          <a href=\"search-results.html\">Search</a>\n          <a href=\"customer-experience.html\">Customer</a>\n          <a href=\"chef-experience.html\">Chef</a>\n          <a href=\"journey.html\">Journey</a>\n          <a href=\"admin.html\">Admin</a>\n        </div>\n"""

page_templates = {
    'index.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z | Homemade Food Marketplace</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section class=\"dashboard-panel\">
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">ktchn-z: home-cooked food, local chefs, clear role-based experiences</h1>
          <p class=\"subtitle\">A marketplace where customers order fresh homemade meals and chefs run home kitchens with purpose-built workflows.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Platform purpose</h2>
          <p>ktchn-z is designed for two distinct users: customers who want handcrafted home food, and chefs who want to build a local kitchen business.</p>
        </div>
      </article>

      <div class=\"grid cards-row\" style=\"grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; margin-top: 24px;\">
        <article class=\"card\">
          <div class=\"card-body\">
            <h3>Customer experience</h3>
            <p>Search dishes, follow chefs, place orders, schedule delivery, and track every meal from kitchen to doorstep.</p>
            <a href=\"customer-experience.html\">Explore customer path</a>
          </div>
        </article>
        <article class=\"card\">
          <div class=\"card-body\">
            <h3>Chef experience</h3>
            <p>Register your kitchen, publish menus, manage inventory, accept orders, and grow income with live cooking.</p>
            <a href=\"chef-experience.html\">Explore chef path</a>
          </div>
        </article>
      </div>

      <article class=\"card\" style=\"margin-top: 28px;\">
        <div class=\"card-body\">
          <h2>Experience-first definitions</h2>
          <p>Every feature on ktchn-z should support either the customer ordering journey or the chef kitchen operations. The homepage now highlights both paths clearly.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z platform experience definition and role separation.</p>
    </div>
  </footer>
</body>
</html>
""",
    'search-results.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Search | Food & Chef Discovery</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section>
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Search and discover homemade food</h1>
          <p class=\"subtitle\">Customers can find dishes by cuisine, chef, dietary preferences, price, delivery time, or live kitchen status.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Search features</h2>
          <p>Search bar with categories and filters helps users narrow results quickly. Results show chef rating, distance, availability, and dietary tags.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Result types</h2>
          <p>Customers can switch between dish results, chef profiles, and live kitchen streams, making discovery flexible and fast.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h3>Customer actions</h3>
          <ul style=\"padding-left: 18px; color: var(--muted);\">
            <li>Browse chef menus</li>
            <li>Save favorites</li>
            <li>View delivery or pickup timing</li>
            <li>Add items to cart quickly</li>
          </ul>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z search experience for customers and food discovery.</p>
    </div>
  </footer>
</body>
</html>
""",
    'orders.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Orders & History</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section>
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Orders and reorder history</h1>
          <p class=\"subtitle\">Customers can track active orders, review past meals, and quickly reorder favorites from trusted chefs.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Current order tracking</h2>
          <p>The order page groups current status, customer address, expected delivery window, and chef notes in one place.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Order history</h2>
          <p>History cards summarize completed meals, chef names, delivery type, review status, and reorder buttons.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Saved reorder items</h2>
          <p>Frequently ordered dishes are surfaced for fast repurchase and customer retention.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z order management for customer retention and repeat purchases.</p>
    </div>
  </footer>
</body>
</html>
""",
    'cart.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Cart & Checkout</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section>
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Cart and checkout</h1>
          <p class=\"subtitle\">Customers review items, choose delivery or pickup, and complete checkout with clear payment steps.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Cart summary</h2>
          <p>Itemized order summary shows dish names, chef details, quantity, subtotal, and stock availability.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Delivery preferences</h2>
          <p>Choose delivery, pickup, and scheduling options, while keeping timing and cost visible.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Payment & totals</h2>
          <p>Show payment method options, taxes, fees, and final totals before placing the order.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z checkout flow designed for customer confidence and order clarity.</p>
    </div>
  </footer>
</body>
</html>
""",
    'chef-dashboard.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Chef Dashboard</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section>
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Chef dashboard</h1>
          <p class=\"subtitle\">A clean, no-image overview of the chef workflow from orders to inventory and earnings.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Kitchen health</h2>
          <p>Track active orders, stock alerts, menu availability, and overall prep capacity in one view.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Menu and inventory</h2>
          <p>Update item descriptions, categories, quantity remaining, and availability without leaving the dashboard.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Order management</h2>
          <p>Accept or reject incoming orders, update status, and keep customer expectations aligned with kitchen progress.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Earnings and payout</h2>
          <p>See net revenue, pending payout amounts, and platform fees. Chefs can review the earnings lifecycle from order completion to payout.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z chef operations and kitchen management overview.</p>
    </div>
  </footer>
</body>
</html>
""",
    'chef-profile.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Chef Profile</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section>
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Chef profile</h1>
          <p class=\"subtitle\">A chef detail page that focuses on trust, menu clarity, delivery information, and customer value.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Kitchen story</h2>
          <p>Introduce the chef, kitchen concept, cuisine type, certifications, and local delivery capabilities.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Signature menu</h2>
          <p>Showcase a small set of featured dishes with price, available quantity, dietary labels, and estimated prep time.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Reviews and trust</h2>
          <p>Display chef rating, recent review highlights, and why customers keep returning to this kitchen.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z chef profile page for customer browsing and decision-making.</p>
    </div>
  </footer>
</body>
</html>
""",
    'favorites.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Favorites</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section>
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Favorite chefs</h1>
          <p class=\"subtitle\">A focused page for the chefs customers trust, with quick access to reorder and new chef updates.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Saved chefs</h2>
          <p>Customers can access favorite kitchens, follow new menu items, and see which chefs are available now.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Favorites workflow</h2>
          <p>Keep a shortlist of trusted chefs to speed reorder decisions and discover seasonal specials from the same kitchens.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z favorites page for saved chef discovery and reordering.</p>
    </div>
  </footer>
</body>
</html>
""",
    'food-detail.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Food Detail</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section>
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Food item detail</h1>
          <p class=\"subtitle\">A clear food page that focuses on ingredients, dietary labels, chef context, and ordering information.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Dish overview</h2>
          <p>Show the dish name, chef origin, price, quantity available, estimated time, and dietary attributes in simple text format.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Ingredients and nutrition</h2>
          <p>Provide ingredient details, nutrition notes, preparation style, and any allergen warnings.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Order actions</h2>
          <p>Include quantity selection, add-to-cart action, and delivery or pickup timing guidance.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z food detail page focused on ordering clarity and chef context.</p>
    </div>
  </footer>
</body>
</html>
""",
    'chef-experience.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Chef Experience</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section class=\"dashboard-panel\">
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Chef experience</h1>
          <p class=\"subtitle\">A role-based chef flow for kitchen setup, menu management, order fulfillment, and earnings tracking.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Registration and verification</h2>
          <p>Chefs register, upload kitchen photos, submit food safety documents, and set operating hours and delivery radius.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Menu creation</h2>
          <p>Create dishes with name, price, description, ingredients, dietary tags, and inventory quantity.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Order workflow</h2>
          <p>Accept incoming orders, update status from preparing to ready, and keep customers informed about timing.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Growth and reputation</h2>
          <p>Build followers, share menu stories, earn ratings, and get paid after delivery confirmation.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z chef experience page for kitchen operators and business growth.</p>
    </div>
  </footer>
</body>
</html>
""",
    'customer-experience.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Customer Experience</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section class=\"dashboard-panel\">
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Customer experience</h1>
          <p class=\"subtitle\">A clean experience description for customers buying homemade meals from local chefs.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Onboarding</h2>
          <p>Customers sign in, set delivery preferences, and save dietary needs to personalize their food feed.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Discovery</h2>
          <p>Search for dishes, browse chef stories, and filter by cuisine, price, distance, and live availability.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Checkout and tracking</h2>
          <p>Add meals to cart, choose delivery or pickup, schedule orders, and follow the order from preparation to delivery.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Favorites and repeat orders</h2>
          <p>Save favorite chefs, reorder trusted meals, and get suggestions from recurring kitchen partners.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z customer experience page for meal discovery and order flow.</p>
    </div>
  </footer>
</body>
</html>
""",
    'dashboards.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Dashboards | Chef & Customer Experiences</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section class=\"dashboard-panel\">
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Platform dashboards for chefs and customers</h1>
          <p class=\"subtitle\">A simplified, role-specific view of features and workflows for both customer ordering and chef operations.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Customer dashboard goals</h2>
          <p>Provide personalized recommendations, favorites, order tracking, and easy repeat purchases.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Chef dashboard goals</h2>
          <p>Enable chefs to manage inventory, orders, menu content, livestream cooking sessions, and payout tracking.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Platform controls</h2>
          <p>Admins monitor approvals, disputes, chef verification, and customer support in a central admin control flow.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z dashboards clarified by role and user experience.</p>
    </div>
  </footer>
</body>
</html>
""",
    'journey.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z User Journey</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section class=\"dashboard-panel\">
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Customer and chef journey</h1>
          <p class=\"subtitle\">A clear walkthrough of how both user types move through the platform.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Customer journey</h2>
          <p>Sign in, search and discover meals, add items to cart, check out, track delivery, review the chef, and reorder favorites.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Chef journey</h2>
          <p>Register kitchen, publish menu items, receive orders, prepare meals, update order status, and get paid after delivery.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Why the split matters</h2>
          <p>Customers need discovery and checkout simplicity, while chefs need management and operational clarity. ktchn-z separates these paths so each user can move faster.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z user journey with separate customer and chef flows.</p>
    </div>
  </footer>
</body>
</html>
""",
    'admin.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Admin | Unified Control</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section class=\"dashboard-panel\">
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Admin control center</h1>
          <p class=\"subtitle\">The admin role manages chef approvals, customer support, dispute resolution, and platform safety.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Approval flow</h2>
          <p>Admins review chef and kitchen submissions, approve certifications, and validate new menu operators.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Support and messaging</h2>
          <p>Admins send one-way messages to customers and chefs for verification, refunds, order updates, and safety checks.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Moderation</h2>
          <p>Review reports, handle disputes, and keep food safety, quality, and service standards aligned with platform policy.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z admin experience for platform operations and trust.</p>
    </div>
  </footer>
</body>
</html>
""",
    'signup.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Sign Up</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section>
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Create your ktchn-z account</h1>
          <p class=\"subtitle\">Start as a customer or begin building your chef kitchen.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Role selection</h2>
          <p>Choose whether you are ordering meals or growing a home kitchen business.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Customer sign-up</h2>
          <p>Sign in with Google, add your delivery address, and save food preferences.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Chef sign-up</h2>
          <p>Provide kitchen details, upload certification, and set cooking hours to start taking orders.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z sign-up flow for customers and chefs.</p>
    </div>
  </footer>
</body>
</html>
""",
    'signin.html': """<!DOCTYPE html>
<html lang=\"en\">
<head>
  <meta charset=\"UTF-8\" />
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
  <title>ktchn-z Sign In</title>
  <link rel=\"stylesheet\" href=\"styles.css\" />
</head>
<body>
  <header>
    <div class=\"container\">
      <div class=\"nav\">
        <a class=\"brand\" href=\"index.html\">
          <span>k</span>
          ktchn-z
        </a>
""" + nav_primary + """
      </div>
    </div>
  </header>

  <main class=\"container\">
    <section>
      <div class=\"section-head\">
        <div>
          <h1 class=\"page-title\">Welcome back</h1>
          <p class=\"subtitle\">Sign in and continue your ktchn-z experience as a customer or chef.</p>
        </div>
      </div>

      <article class=\"card\">
        <div class=\"card-body\">
          <h2>Sign in options</h2>
          <p>Use Google or email to access saved orders, favorites, or chef operations.</p>
        </div>
      </article>

      <article class=\"card\" style=\"margin-top: 20px;\">
        <div class=\"card-body\">
          <h2>Need an account?</h2>
          <p>New users can create a customer or chef profile and begin using the platform immediately.</p>
        </div>
      </article>
    </section>
  </main>

  <footer>
    <div class=\"container\">
      <p>ktchn-z sign-in page with simple access for returning users.</p>
    </div>
  </footer>
</body>
</html>
"""
}

for filename, content in page_templates.items():
    (root / filename).write_text(content, encoding='utf-8')

print(f'Rewrote {len(page_templates)} pages')
