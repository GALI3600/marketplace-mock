import random
import sys
import time

import psycopg2

DB_URL = "postgresql://marketplace:marketplace123@localhost:5434/marketplace"

CATEGORIES = [
    "Eletronicos",
    "Roupas",
    "Casa e Decoracao",
    "Esportes",
    "Livros",
    "Brinquedos",
    "Alimentos",
    "Beleza",
    "Automotivo",
    "Informatica",
]

PRODUCTS_BY_CATEGORY = {
    "Eletronicos": [
        "Smartphone Galaxy S24", "iPhone 15 Pro", "Fone Bluetooth JBL", "Smart TV 55 polegadas",
        "Caixa de Som Portátil", "Smartwatch Fit", "Câmera Digital Canon", "Tablet Samsung",
        "Carregador Sem Fio", "Drone DJI Mini",
    ],
    "Roupas": [
        "Camiseta Básica Preta", "Calça Jeans Slim", "Jaqueta Corta-Vento", "Tênis Casual Branco",
        "Vestido Floral", "Moletom Oversized", "Bermuda Sarja", "Camisa Social Azul",
        "Saia Midi Plissada", "Boné Aba Reta",
    ],
    "Casa e Decoracao": [
        "Luminária de Mesa LED", "Jogo de Toalhas 5 peças", "Quadro Decorativo Abstrato",
        "Tapete Shaggy 2x1.5m", "Kit Almofadas Decorativas", "Organizador de Cozinha",
        "Cortina Blackout", "Vaso Cerâmico Grande", "Espelho Redondo Dourado", "Relógio de Parede",
    ],
    "Esportes": [
        "Bola de Futebol Nike", "Esteira Ergométrica", "Halteres 10kg Par", "Tapete de Yoga",
        "Raquete de Tênis Wilson", "Luvas de Boxe", "Bicicleta Aro 29", "Skate Profissional",
        "Corda de Pular Speed", "Mochila Trilha 50L",
    ],
    "Livros": [
        "O Senhor dos Anéis", "Clean Code", "1984 George Orwell", "Harry Potter Box Set",
        "Sapiens", "O Pequeno Príncipe", "A Arte da Guerra", "Pai Rico Pai Pobre",
        "Dom Casmurro", "Python Fluente",
    ],
    "Brinquedos": [
        "LEGO Technic 500 peças", "Boneca Barbie Fashion", "Carrinho Controle Remoto",
        "Jogo Banco Imobiliário", "Quebra-Cabeça 1000 peças", "Nerf Blaster Elite",
        "Massinha Play-Doh Kit", "Pista Hot Wheels", "Pelúcia Urso Grande", "Jogo UNO",
    ],
    "Alimentos": [
        "Kit Chocolate Belga", "Café Especial 1kg", "Azeite Extra Virgem 500ml",
        "Kit Temperos Gourmet", "Whey Protein 900g", "Granola Artesanal", "Mel Puro 500g",
        "Chá Importado Kit 50un", "Castanhas Mix Premium", "Pasta de Amendoim 1kg",
    ],
    "Beleza": [
        "Perfume Masculino 100ml", "Kit Skincare Facial", "Secador de Cabelo Profissional",
        "Paleta de Sombras 18 cores", "Hidratante Corporal 400ml", "Chapinha Titanium",
        "Kit Maquiagem Completo", "Protetor Solar FPS 50", "Shampoo Anticaspa 300ml",
        "Creme para Barba",
    ],
    "Automotivo": [
        "Câmera de Ré HD", "Aspirador Automotivo 12V", "Suporte Celular Magnético",
        "Capa para Volante Couro", "Kit Limpeza Automotiva", "Carregador Veicular USB-C",
        "Tapete Automotivo Universal", "Difusor Aromatizador Carro", "Luz LED Interior",
        "Organizador Porta-Malas",
    ],
    "Informatica": [
        "Mouse Gamer RGB", "Teclado Mecânico", "Monitor 27 polegadas 144Hz",
        "SSD NVMe 1TB", "Webcam Full HD", "Headset Gamer 7.1", "Notebook Gamer i7",
        "Hub USB-C 7 em 1", "Mousepad XXL", "Cadeira Gamer Ergonômica",
    ],
}

DESCRIPTIONS = [
    "Produto de alta qualidade com garantia de 1 ano.",
    "Design moderno e acabamento premium.",
    "Ótimo custo-benefício para o dia a dia.",
    "Material resistente e durável.",
    "Ideal para presente. Embalagem especial disponível.",
    "Produto importado com certificação internacional.",
    "Mais vendido da categoria. Avaliação 4.8 estrelas.",
    "Edição limitada com cores exclusivas.",
    "Produto sustentável e eco-friendly.",
    "Tecnologia de ponta com performance superior.",
]


def main():
    conn = psycopg2.connect(DB_URL)
    cur = conn.cursor()

    # Criar categorias
    category_ids = {}
    for name in CATEGORIES:
        cur.execute(
            "INSERT INTO categories (name, created_at) VALUES (%s, NOW()) RETURNING id",
            (name,),
        )
        category_ids[name] = cur.fetchone()[0]

    # Criar 100 produtos (10 por categoria)
    count = 0
    for cat_name, products in PRODUCTS_BY_CATEGORY.items():
        cat_id = category_ids[cat_name]
        for product_name in products:
            price = round(random.uniform(19.90, 4999.90), 2)
            description = random.choice(DESCRIPTIONS)
            image_url = "https://picsum.photos/400/300"
            cur.execute(
                """INSERT INTO products (name, description, price, image_url, category_id, created_at, updated_at)
                   VALUES (%s, %s, %s, %s, %s, NOW(), NOW())""",
                (product_name, description, price, image_url, cat_id),
            )
            count += 1

    conn.commit()
    cur.close()
    conn.close()
    print(f"Seed concluído: {len(CATEGORIES)} categorias e {count} produtos criados.")


if __name__ == "__main__":
    main()
