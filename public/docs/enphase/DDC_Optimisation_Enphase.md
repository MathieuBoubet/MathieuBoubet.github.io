# Cahier des Charges - Projet IoT Green IT (Optimisation Enphase)

## 1. Contexte et Objectifs

**Problématique imposée :** « Consommer moins d'énergie, sauf si elle est gratuite. »

**Objectif principal :** Asservir la puissance de calcul (et donc la consommation électrique) d'un équipement informatique lourd (GPU) à la production instantanée d'un parc de panneaux solaires gérés par des micro-onduleurs Enphase.

L'objectif est d'atteindre un bilan énergétique neutre pendant les phases de traitement de données ou de minage, en forçant le système informatique à ne consommer que le surplus d'énergie photovoltaïque généré.

## 2. Exigences Fonctionnelles

1. **Extraction de Données (API Enphase)**
   - Le système doit s'authentifier et interroger l'API locale ou cloud du système Enphase Envoy.
   - Les données de production solaire doivent être rafraîchies à un intervalle défini (par exemple toutes les 5 à 15 minutes, selon les limitations de l'API).

2. **Logique de Décision (Régulation)**
   - Le script doit calculer la puissance excédentaire (Production solaire - Consommation résiduelle de l'habitat).
   - Si un excédent est détecté, la puissance limite du GPU (Power Limit) doit être augmentée proportionnellement.
   - Si la consommation dépasse la production (ex: passage nuageux), le GPU doit être immédiatement bridé à sa puissance minimale de fonctionnement.

3. **Interfaçage Matériel (Hardware Control)**
   - Le système doit envoyer des commandes bas niveau au matériel.
   - L'utilisation de profils prédéfinis via l'interface de commande de logiciels tiers (ex: MSI Afterburner CLI) ou des appels d'API de gestion matérielle (Nvidia SMI) est requise.

## 3. Exigences Techniques et Contraintes

- **Langage de développement :** Python (pour sa facilité de traitement JSON et d'interfaçage système).
- **Communication réseau :** Requêtes HTTP/HTTPS asynchrones (REST API).
- **Fiabilité :** Le système doit être résilient face aux pertes de connexion (timeout) avec l'API Enphase. Si les données ne sont plus reçues, le système doit se placer en mode de sécurité (puissance GPU minimale).
- **Environnement d'exécution :** Service d'arrière-plan ou tâche planifiée s'exécutant sur le système hôte Windows gérant le GPU.

## 4. Architecture Globale (Cycle en V)

1. **Phase de récupération (Fetch) :** Requête API vers la Gateway Enphase.
2. **Phase de parsing :** Extraction du delta (Production - Consommation).
3. **Phase de traduction :** Conversion du delta en pourcentage de Power Limit GPU.
4. **Phase d'exécution (Execution) :** Appel de processus système (Subprocess) pour modifier les paramètres matériels.
5. **Phase de validation :** Temporisation avant le prochain cycle de contrôle.

## 5. Critères de Réussite

- Le script s'exécute de manière autonome en arrière-plan sans intervention humaine.
- La latence entre une chute de production solaire et la réduction de charge du GPU est inférieure au cycle de rafraîchissement des données Enphase.
- La consommation globale du réseau électrique externe (EDF) pour le matériel informatique visé tend vers 0 kWh en journée ensoleillée.
