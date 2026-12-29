# Política de Privacidade do nanabi

Última atualização: 29 de dezembro de 2026
Responsável: Lucian Tavares Martins da Silva · Contato: lucian.sistemas.sc@gmail.com

## 1. O que fica no seu aparelho
O nanabi guarda no próprio aparelho os registros do bebê (alimentação, sono, fraldas, saúde, crescimento, consultas, lembretes) e as fotos e PDFs que você anexa. O app não tem conta, não pede e-mail e não envia esses registros para nenhum servidor nosso. Fotos e câmera só são acessadas quando você escolhe anexar um arquivo.

Se o backup do Android estiver ligado no seu aparelho, o Google pode guardar uma cópia do banco do app na sua conta Google, segundo as configurações do sistema. Isso é feito pelo sistema, não pelo nanabi. Os identificadores dos serviços da seção 3 não entram nessa cópia.

## 2. Assinatura Premium e compras
O pagamento é feito no Google Play. O nanabi nunca vê nem guarda número de cartão ou dados de pagamento.

Para saber se a assinatura está ativa, o app usa o serviço **RevenueCat**. Ao abrir o app, ao comprar e ao restaurar compras, o RevenueCat recebe:
- o histórico de compras e o estado da assinatura (produto, datas, teste grátis, renovação);
- um **identificador anônimo** gerado pelo serviço para este app neste aparelho (não é seu nome, e-mail ou conta);
- dados técnicos da conexão, como o endereço IP, a partir do qual ele deduz um **país aproximado**, além da versão do app e do sistema.

O app não envia seu nome, e-mail, os registros do bebê nem atributos de perfil ao RevenueCat, não usa o identificador de publicidade do aparelho e mantém desligados os diagnósticos opcionais do RevenueCat. A política de privacidade do RevenueCat está em https://www.revenuecat.com/privacy.

Para que "Restaurar compras" funcione depois de reinstalar o app, o identificador anônimo pode ser guardado também no **Block Store do Google**. Isso significa que o Google pode manter uma cópia desse identificador, ligada à sua conta Google, e que ele pode ser recuperado no mesmo aparelho ou em outro. Os registros do bebê não vão para o Block Store.

## 3. Relatórios de erro e dados de uso
Esta seção vale a partir da versão 1.0.4 do app; as versões anteriores não enviam relatórios de erro nem dados de uso.
Para corrigir falhas e saber quais partes do app são usadas, o nanabi envia relatórios de erro e dados de uso. Isso vem **ligado** e você pode desligar quando quiser em **Ajustes > Privacidade > Enviar erros e dados de uso**.

**O que você registra sobre o bebê não é enviado:** nem nomes, datas, valores, anotações, fotos ou anexos. O envio de uso diz apenas, por exemplo, que a tela de sono foi aberta ou que um registro de fralda foi salvo.

Usamos três serviços:

- **Firebase Crashlytics (Google):** quando o app falha, recebe o relatório técnico (pilha de execução e mensagem do erro, estado do app e do aparelho no momento, como memória, espaço livre e orientação da tela), modelo, fabricante e versão do sistema do aparelho, versão do app, horário e um identificador de instalação.
- **Google Analytics para Firebase (Google):** recebe as telas abertas e as ações feitas no app (salvar, editar, excluir, cronômetros, assinatura, exportação, permissão de notificação), primeira abertura, sessões e tempo de uso, atualizações do app e do sistema e, quando há compra na Google Play, o produto e o preço; um identificador da instância do app e um identificador de instalação do Firebase; modelo do aparelho, versão do sistema, idioma, versão do app e a **localização aproximada** (país, região e cidade), deduzida do endereço IP.
- **PostHog (servidores nos Estados Unidos):** recebe as mesmas telas e ações; um identificador anônimo e de sessão criados pelo app; fabricante, modelo e tipo do aparelho, nome e versão do sistema, tamanho da tela, idioma, fuso horário, nome e versão do app; e a **localização aproximada** deduzida do endereço IP. O endereço IP é usado para essa dedução e não é guardado.

O app não usa GPS, não pede permissão de localização, não usa o identificador de publicidade, não grava a tela e não tem anúncios. Os dados não são vendidos nem usados para publicidade. A transmissão é criptografada (HTTPS).

**Desligar:** o app para de enviar, inclusive depois de fechado e aberto de novo, descarta o que ainda não tinha sido enviado e zera o identificador do Google Analytics. O que já foi recebido continua guardado pelos prazos abaixo.

**Por quanto tempo:** relatórios de erro, 90 dias; dados de uso no Google Analytics, 14 meses; no PostHog, 1 ano.

Políticas dos serviços: https://firebase.google.com/support/privacy e https://posthog.com/privacy.

As notificações (lembretes) continuam sendo geradas no aparelho. O app não envia notificações a partir de servidores.

## 4. Compartilhamento
Quando você exporta um relatório (PDF ou CSV), ele vai para onde você escolher no menu de compartilhamento do sistema. Fora isso, não compartilhamos dados com terceiros além do Google (Google Play, Block Store, Firebase Crashlytics e Google Analytics para Firebase), do RevenueCat e do PostHog, descritos acima.

## 5. Seus direitos e como apagar
Os registros estão só no seu aparelho: apagar os dados do app ou desinstalá-lo os remove. Para o histórico de compras guardado pelo RevenueCat e pelo Google, escreva para lucian.sistemas.sc@gmail.com ou use os controles da sua conta Google. Para pedir a exclusão do que o RevenueCat guarda, escreva para lucian.sistemas.sc@gmail.com informando o número do pedido do Google Play (ele aparece no recibo enviado pelo Google); com ele localizamos o seu registro e pedimos ao RevenueCat que o apague.

**Dados de erro e de uso:** eles não têm seu nome nem seu e-mail, e o app não mostra os identificadores, por isso normalmente não conseguimos saber quais são os seus. Para parar o envio, desligue a opção em Ajustes; desinstalar o app remove os identificadores do aparelho. Esses identificadores, e os relatórios ainda não enviados, ficam fora do backup do Android e da transferência para outro aparelho. Para pedir a exclusão, escreva para lucian.sistemas.sc@gmail.com informando o modelo do aparelho, a versão do app e as datas aproximadas de uso; apagamos o que conseguirmos localizar. Sem pedido, os dados são apagados ao fim dos prazos acima.

## 6. Crianças
O app é para pais e responsáveis registrarem a rotina de um bebê; não é dirigido a crianças.

## 7. Mudanças
Se esta política mudar, a nova versão será publicada neste endereço com a data atualizada.
