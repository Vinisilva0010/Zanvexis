// IMPORTANTE: Substitua 'SUA_CHAVE_STRIPE_AQUI' pela sua chave do Stripe
// NUNCA commite chaves secretas no repositório!
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'SUA_CHAVE_STRIPE_AQUI');

async function createPrice() {
  try {
    // Criar produto
    const product = await stripe.products.create({
      name: 'Professional Plan',
      description: 'Plano Professional com 7 dias de trial gratuito',
    });

    console.log('✅ Produto criado:', product.id);

    // Criar preço
    const price = await stripe.prices.create({
      unit_amount: 1000, // $10.00 em centavos
      currency: 'usd',
      recurring: {
        interval: 'month',
      },
      product: product.id,
    });

    console.log('✅ Preço criado:', price.id);
    console.log('\n🎉 Pronto! Use esta variável no seu .env.local:');
    console.log(`NEXT_PUBLIC_STRIPE_PRICE_PROFESSIONAL_ID=${price.id}`);
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
}

createPrice();
