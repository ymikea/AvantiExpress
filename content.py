"""Site content and configuration. Edit this file to change copy and images."""

SITE = {
    "name": "Avanti Express",
    "tagline": "Money transfer, made effortless.",
    "email": "hello@avantiespress.com",
    "phone": "+1 (555) 010-2030",
    "whatsapp": "15550102030",
    "address": "100 Harbor Way, Suite 4, Your City",
    "hours": [("Saturday – Thursday", "8:00 AM – 6:00 PM"), ("Friday", "Closed")],
}

NAV = [
    ("index.html", "Home"),
    ("services.html", "Services"),
    ("about.html", "About"),
    ("contact.html#locations", "Locations"),
    ("contact.html", "Contact"),
]


def img(seed, w=800, h=600):
    return f"https://picsum.photos/seed/{seed}/{w}/{h}"


PAGES = {
    "index.html": {
        "title": "Home",
        "destinations": [
            ("London", img("avanti-london", 600, 760)),
            ("Nairobi", img("avanti-nairobi", 600, 760)),
            ("Toronto", img("avanti-toronto", 600, 760)),
            ("Sydney", img("avanti-sydney", 600, 760)),
        ],
        "why": [
            ("Fast", "Transfers are available when you need them.", "bolt"),
            ("Secure", "Modern technology safeguards every transfer.", "shield"),
            ("Private", "Your data stays in safe hands.", "lock"),
        ],
        "advantages": [
            ("Global reach", "Send to many destinations worldwide.", "globe"),
            ("Low fees", "Competitive fees and exchange rates.", "tag"),
            ("Instant notifications", "Know the moment money arrives.", "bell"),
            ("24/7 support", "Friendly help whenever you need it.", "chat"),
        ],
        "services": [
            ("Send Money", "Send cash to multiple locations for pickup."),
            ("Cash Pickup", "Collect cash from locations around the world."),
            ("Bank Transfer", "Send funds securely to bank accounts."),
            ("Mobile Money", "Transfer money to mobile wallets."),
            ("Currency Exchange", "Exchange currencies at competitive rates."),
        ],
        "about_img": img("avanti-community", 900, 800),
        "partners": ["Partner One", "Partner Two", "Partner Three", "Partner Four",
                     "Partner Five", "Partner Six", "Partner Seven", "Partner Eight"],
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
