"""Fallback data, served when GitHub or Medium cannot be reached."""

# Public commits per month, by the main language of the repository.
ACTIVITY = {
    "months": {
        "2023-06": {
            "CSS": 2
        },
        "2023-07": {
            "HTML": 4,
            "JavaScript": 2
        },
        "2023-12": {
            "Other": 1
        },
        "2024-01": {
            "Other": 2
        },
        "2024-03": {
            "Other": 1
        },
        "2024-07": {
            "JavaScript": 3
        },
        "2024-08": {
            "Other": 7
        },
        "2025-07": {
            "Python": 4
        },
        "2025-10": {
            "HTML": 1
        },
        "2026-02": {
            "JavaScript": 13
        },
        "2026-06": {
            "Go": 2,
            "Python": 4
        },
        "2026-07": {
            "Python": 15
        },
        "2026-08": {
            "Python": 5
        },
        "2026-09": {
            "Python": 7
        },
        "2026-10": {
            "Python": 2
        },
        "2026-12": {
            "Python": 4
        }
    }
}

_M = "https://medium.com/@tushardhama3/"

ARTICLES = [
    {"title": "Cerberus: A Secure Access Request Management System with Go, GraphQL, OPA, and AWS S3", "date": "2026-06-07",
     "url": _M + "cerberus-a-secure-access-request-management-system-with-go-graphql-opa-and-aws-s3-abe4e2e0d6ed"},
    {"title": "Building a Robust Email Classification Model: Testing, Validating, and Choosing the Best ML Model", "date": "2025-07-18",
     "url": _M + "building-a-robust-email-classification-model-testing-validating-and-choosing-the-best-ml-a8749be5ca19"},
    {"title": "Getting Started with Apache Kafka Using Python: Core Concepts, Setup, and Demo", "date": "2025-07-13",
     "url": _M + "getting-started-with-apache-kafka-using-python-core-concepts-setup-and-demo-9f865bf492bc"},
    {"title": "Smart Email Assistant: Automating Gmail with Machine Learning and Telegram Bot", "date": "2025-07-01",
     "url": _M + "smart-email-assistant-automating-gmail-with-machine-learning-and-telegram-bot-5ecad5b65ae6"},
    {"title": "Understanding RabbitMQ Streams: A Beginner-Friendly Guide with Real Examples", "date": "2025-05-29",
     "url": _M + "understanding-rabbitmq-streams-a-beginner-friendly-guide-with-real-examples-e3fa329d7f95"},
]
