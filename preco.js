def calcular_preco_final(preco_base, desconto_percentual):
    """
    Calcula o preço final aplicando o desconto.
    Exemplo: preco_base = 100, desconto = 10 -> Preço final: 90
    """
    valor_desconto = preco_base * (desconto_percentual / 100)
    preco_final = preco_base - valor_desconto

    return f"O preço final é: R$ {preco_final}"

# Simulação de uso
print(calcular_preco_final(200, 15))  # Esperado: 170
print(calcular_preco_final(100, 110)) # Aqui o bicho pega...
