# Done in 20 · controle voor versie 1.3.0

De webversie en de testapp gebruiken dezelfde trainingscode. De testapp heeft pakketnaam `nl.frapcoder.workout.debug`. Een geslaagde test met Chromium of een nagebootste Android-koppeling zegt niets over de ondertekening of de werking op een specifiek toestel.

## Controle door een trainer

Controleer bij elke oefening de startpositie, drie stappen, doseereenheid, belasting, materiaal en illustratie. Bekijk beide illustratiestijlen. Let bij bewegingsschema’s op de richting en wat de tekening weglaat. Leg per oefening het oordeel en eventuele correctie vast.

Begin met de voorwaartse en lopende lunges, de banded deficit push-up, de Arnold press, de front- en back squat, de bench fly en de dubbele kettlebell-oefeningen. Controleer ook eenzijdige en explosieve bewegingen, carries, bandankers, veiligheidssteunen en de Turkish get-up. Bij pijn of onveilige uitvoering stopt de test.

## Controle op echte Android-toestellen

| Controle | Verwacht resultaat |
| --- | --- |
| Klein scherm met numeriek toetsenbord | Bij 6,5 kg en twee keer +5 blijven gewicht en 10 herhalingen samen leesbaar. |
| Oefening wisselen | Ga naar 2 en terug. De huidige set staat op nul, de vorige set bevat 10. |
| Wisselen en herstellen | Vervang een oefening. Ongedaan maken wist geen gegevens van de eerdere oefening. |
| Ronde en geschiedenis | Na vijf verschillende posities is één ronde zichtbaar. Na afronden en opnieuw openen blijft het totaal gelijk. |
| Android Terug | Een geopend venster sluit eerst. Tijdens de training pauzeert de klok. Opnieuw openen behoudt de invoer. |
| Toegankelijkheid | Controleer TalkBack, 200% tekst, gebarennavigatie, drie knoppen en uitsparingen. |
| Vliegtuigstand | Start en voltooi een training zonder verbinding. Een videozoekopdracht opent alleen op verzoek. |
| Klok en geluid | Controleer na 20 minuten het signaal met de app open, dempen, pauzeren en hervatten. |
| Android 13 en hoger | Controleer het normale en het monochrome startpictogram met lichte en donkere systeemkleuren. |
| Update | Controleer vooraf pakketnaam en certificaat. Installeer op een testtoestel met testgegevens over de vorige versie heen. Controleer profiel, historie en actieve training. Verwijder bij een certificaatconflict de bestaande app niet. |

## Voor Google Play

Controleer in Play Console dat code 9 hoger is dan alle eerdere uploads. Bouw de bundel met de bestaande uploadsleutel. Controleer de handtekening, voer de interne test uit en beoordeel het pre-launchrapport. Publicatie in productie volgt pas na een afzonderlijk besluit.
