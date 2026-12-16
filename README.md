LOVELY - pack d'installation
1) Faites une sauvegarde Supabase.
2) Ouvrez Supabase > SQL Editor et exécutez supabase_setup.sql.
3) Remplacez index.html sur votre hébergement/GitHub par celui fourni.
4) Vérifiez Auth > URL Configuration et activez la confirmation e-mail selon votre choix.
5) Testez avec deux comptes de test: like réciproque, match, conversation, messages, notification, blocage et signalement.

Limites à connaître:
- Ce pack utilise les tables existantes profiles, likes, conversations, conversation_members et messages.
- Le script ajoute matches, notifications, blocks et reports sans supprimer les membres.
- Il suppose que conversations.id a un DEFAULT UUID et que conversation_members.joined_at a un DEFAULT.
- Le déclencheur de like suppose que likes.user_id et likes.liked_user_id sont UUID.
- La création de conversation est automatique au Match.
- Pour la modération réelle des signalements, il faut une interface/admin sécurisée côté serveur.
- Le script ne modifie pas les policies existantes des tables profiles, likes, messages, conversations et conversation_members.
- Le code client n'utilise jamais service_role. Le publishable key est prévu pour le navigateur, avec RLS obligatoire.
- Le fonctionnement réel ne peut pas être certifié sans exécuter les migrations et tester le projet dans votre Supabase.
