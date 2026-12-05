"""Site content and configuration. Edit this file to change copy and images."""

SITE = {
    "name": "Avanti Express",
    "tagline": "Money transfer, made effortless.",
    "email": "hello@avantiespress.com",
    "phone": "+1 (555) 010-2030",
    "whatsapp": "15550102030",
    "address": "100 Harbor Way, Suite 4, Your City",
}

NAV = [
    ("index.html", "Home"),
    ("services.html", "Services"),
    ("about.html", "About"),
    ("contact.html", "Contact"),
]


def img(seed, w=800, h=600):
    return f"https://picsum.photos/seed/{seed}/{w}/{h}"


PAGES = {
    "index.html": {
        "title": "Home",
        "hero_img": img("avanti-harbor", 1000, 1200),
        "side_img": img("avanti-city", 900, 700),
        "why": [
            ("Fast", "Transfers delivered quickly to the people who need them.", "bolt"),
            ("Secure", "Modern safeguards protect every transaction.", "lock"),
            ("Private", "Your personal data stays in safe hands.", "eye"),
        ],
        "advantages": [
            ("Low fees", "Competitive fees and exchange rates."),
            ("Great support", "Friendly help whenever you need it."),
            ("Global reach", "Send to many countries worldwide."),
            ("Direct to bank", "Deposit straight into bank accounts."),
            ("Built on trust", "Loyal customers and long relationships."),
            ("Compliant", "Placeholder: add your licensing details."),
        ],
        "services": [
            ("Send Money", "Send cash to multiple locations for pickup."),
            ("Cash Pickup", "Collect cash from locations around the world."),
            ("Bank Transfer", "Securely send funds to bank accounts."),
            ("Mobile Money", "Top up mobile wallets in seconds."),
            ("Currency Exchange", "Exchange currencies at competitive rates."),
        ],
    },
    "services.html": {
        "title": "Services",
        "services": [
            {"name": "Send Money", "desc": "Send cash to multiple locations for pickup.", "img": img("send")},
            {"name": "Cash Pickup", "desc": "Collect cash from locations around the world.", "img": img("pickup")},
            {"name": "Bank Transfer", "desc": "Securely send funds to bank accounts.", "img": img("bank")},
            {"name": "Mobile Money", "desc": "Top up mobile wallets in seconds.", "img": img("mobile")},
            {"name": "Currency Exchange", "desc": "Exchange currencies at competitive rates.", "img": img("fx")},
        ],
    },
    "about.html": {
        "title": "About",
        "img": img("about-team", 900, 700),
        "values": [("Speed", "Every minute counts when family is waiting."),
                   ("Trust", "Relationships built over years, not transactions."),
                   ("Clarity", "Clear fees. No surprises.")],
    },
    "contact.html": {"title": "Contact", "img": img("contact", 900, 700)},
}
