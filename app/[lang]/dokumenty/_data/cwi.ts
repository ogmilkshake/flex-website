import type { ContentMap } from "./types";

const pl = [
  {
    heading: "",
    html: `<p>Regulamin uczestnictwa – Program AWS CWI, Flexwelder Hub Sp. z o.o. Obowiązuje od dnia 1 kwietnia 2026.</p>`,
  },
  {
    heading: "§1. Postanowienia ogólne",
    html: `<p>1. Niniejszy Regulamin określa zasady uczestnictwa w programie AWS Certified Welding Inspector (AWS CWI) organizowanym przez Flexwelder Hub Sp. z o.o.</p>
<p>2. Organizatorem programu jest Flexwelder Hub Sp. z o.o., ul. Bojkowska 35A, 44-100 Gliwice, Polska, NIP: 9662195817, e-mail: <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>, strona internetowa: <a href="https://www.flexwelder.com">www.flexwelder.com</a>.</p>
<p>3. Program realizowany jest we współpracy z American Welding Society (AWS), które odpowiada za procedury egzaminacyjne i certyfikację.</p>`,
  },
  {
    heading: "§2. Zakres programu",
    html: `<p>1. Program może obejmować w szczególności:</p>
<ul>
<li>a. szkolenie przygotowawcze,</li>
<li>b. organizację egzaminu Part B,</li>
<li>c. wsparcie w procesie aplikacji AWS,</li>
<li>d. przygotowanie do egzaminu Part C.</li>
</ul>
<p>2. Zakres konkretnej edycji programu określany jest każdorazowo w ofercie lub komunikacji przesyłanej Uczestnikowi.</p>
<p>3. Egzamin Part C może być realizowany niezależnie, w zewnętrznych centrach egzaminacyjnych, w tym Prometric.</p>`,
  },
  {
    heading: "§3. Warunki uczestnictwa",
    html: `<p>1. Warunkiem udziału w programie jest spełnienie wymagań formalnych AWS.</p>
<p>2. Uczestnik zobowiązany jest dostarczyć komplet wymaganych dokumentów w terminie wskazanym przez Organizatora.</p>
<p>3. Brak spełnienia wymagań formalnych albo brak kompletu dokumentów może skutkować niedopuszczeniem do egzaminu.</p>
<p>4. Uczestnik zobowiązany jest do przestrzegania procedur Organizatora, AWS oraz innych partnerów zewnętrznych uczestniczących w realizacji programu.</p>`,
  },
  {
    heading: "§4. Zgłoszenie i zawarcie umowy",
    html: `<p>1. Zgłoszenie do programu następuje poprzez przesłanie danych niezbędnych do rejestracji albo danych do wystawienia dokumentu sprzedaży na adres <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Przesłanie zgłoszenia oznacza akceptację niniejszego Regulaminu.</p>
<p>3. Umowa zostaje zawarta z chwilą:</p>
<ul>
<li>a. potwierdzenia przyjęcia zgłoszenia przez Organizatora,</li>
<li>b. wystawienia faktury proforma lub faktury i przyjęcia zgłoszenia do realizacji,</li>
<li>c. dokonania płatności, jeżeli Organizator wskazał taki tryb.</li>
</ul>
<p>4. Liczba miejsc jest ograniczona. O przyjęciu do programu może decydować kolejność zgłoszeń albo wpłat.</p>`,
  },
  {
    heading: "§5. Płatności",
    html: `<p>1. Warunkiem rezerwacji miejsca w programie jest dokonanie płatności w terminie wskazanym przez Organizatora.</p>
<p>2. Brak płatności w terminie może skutkować anulowaniem rezerwacji.</p>
<p>3. Wydanie dokumentów końcowych albo przekazanie danych do dalszych etapów procesu może zostać uzależnione od uprzedniego uregulowania pełnej należności.</p>`,
  },
  {
    heading: "§6. Rezygnacja i zmiany",
    html: `<p>1. Rezygnacja z udziału w programie wymaga przesłania wiadomości e-mail na adres <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Rezygnacja po zawarciu umowy wiąże się z obowiązkiem pokrycia 100% ceny programu.</p>
<p>3. Nieobecność Uczestnika nie stanowi podstawy do zwrotu opłaty.</p>
<p>4. Organizator może dopuścić zmianę Uczestnika albo przeniesienie udziału na inny termin, jeżeli pozwalają na to warunki organizacyjne oraz wymagania AWS. Zgoda taka wymaga wyraźnego potwierdzenia przez Organizatora.</p>`,
  },
  {
    heading: "§7. Egzamin i certyfikacja",
    html: `<p>1. AWS odpowiada za zasady egzaminowania, ocenę wyników oraz przyznanie certyfikatu.</p>
<p>2. Flexwelder odpowiada za organizację programu w zakresie pozostającym pod jego kontrolą, w szczególności za kwestie szkoleniowe, logistyczne i administracyjne.</p>
<p>3. Udział w programie nie gwarantuje:</p>
<ul>
<li>a. dopuszczenia do egzaminu,</li>
<li>b. zdania egzaminu,</li>
<li>c. uzyskania certyfikatu AWS.</li>
</ul>
<p>4. Wynik egzaminu zależy od przygotowania Uczestnika oraz spełnienia wymogów AWS.</p>`,
  },
  {
    heading: "§8. Zmiany organizacyjne",
    html: `<p>1. Organizator zastrzega sobie prawo do zmiany terminu, miejsca, harmonogramu albo formy realizacji programu z przyczyn organizacyjnych, technicznych lub niezależnych od Organizatora, w tym wynikających z decyzji AWS.</p>
<p>2. W przypadku odwołania programu przez Organizatora Uczestnikowi przysługuje udział w innym terminie albo zwrot 100% wniesionej opłaty.</p>
<p>3. Odpowiedzialność Organizatora ogranicza się do zwrotu opłaty za program. Organizator nie odpowiada za koszty pośrednie poniesione przez Uczestnika.</p>`,
  },
  {
    heading: "§9. Prawo odstąpienia",
    html: `<p>1. Konsument oraz przedsiębiorca uprzywilejowany mają prawo odstąpić od umowy zawartej na odległość w terminie 14 dni od dnia jej zawarcia, chyba że rozpoczęcie świadczenia nastąpiło za ich wyraźną zgodą przed upływem tego terminu.</p>
<p>2. Jeżeli Uczestnik zażąda rozpoczęcia świadczenia przed upływem terminu do odstąpienia, zastosowanie mają przepisy prawa powszechnie obowiązującego dotyczące usług rozpoczętych przed upływem terminu odstąpienia.</p>
<p>3. Oświadczenie o odstąpieniu należy przesłać na adres <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> albo na adres siedziby Organizatora.</p>`,
  },
  {
    heading: "§10. Reklamacje",
    html: `<p>1. Reklamacje dotyczące organizacji programu należy składać na adres <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> w terminie 14 dni roboczych od dnia zakończenia programu albo dnia, w którym program miał się odbyć.</p>
<p>2. Organizator rozpatrzy reklamację w terminie 14 dni od dnia jej otrzymania, a w sprawach bardziej złożonych nie później niż w terminie 30 dni.</p>
<p>3. Reklamacja nie może dotyczyć wyniku egzaminu ani decyzji certyfikacyjnych AWS.</p>`,
  },
  {
    heading: "§11. Postanowienia końcowe",
    html: `<p>1. W sprawach nieuregulowanych niniejszym Regulaminem zastosowanie ma Regulamin świadczenia usług szkoleniowych, egzaminacyjnych i edukacyjnych Flexwelder Hub Sp. z o.o. oraz przepisy prawa polskiego.</p>
<p>2. Regulamin wchodzi w życie z dniem wskazanym w jego nagłówku.</p>`,
  },
];

const en = [
  {
    heading: "",
    html: `<p>Terms of Participation – AWS CWI Programme, Flexwelder Hub Sp. z o.o. Effective from 1 April 2026.</p>`,
  },
  {
    heading: "§1. General Provisions",
    html: `<p>1. These Terms and Conditions set out the rules for participation in the AWS Certified Welding Inspector (AWS CWI) programme organised by Flexwelder Hub Sp. z o.o.</p>
<p>2. The programme is organised by Flexwelder Hub Sp. z o.o., ul. Bojkowska 35A, 44-100 Gliwice, Poland, NIP: 9662195817, e-mail: <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>, website: <a href="https://www.flexwelder.com">www.flexwelder.com</a>.</p>
<p>3. The programme is delivered in cooperation with the American Welding Society (AWS), which is responsible for examination procedures and certification.</p>`,
  },
  {
    heading: "§2. Scope of the Programme",
    html: `<p>1. The programme may include, in particular:</p>
<ul>
<li>a. preparatory training,</li>
<li>b. organisation of the Part B examination,</li>
<li>c. support with the AWS application process,</li>
<li>d. preparation for the Part C examination.</li>
</ul>
<p>2. The scope of each edition of the programme is specified in the offer or communication sent to the Participant.</p>
<p>3. The Part C examination may be taken independently at external examination centres, including Prometric.</p>`,
  },
  {
    heading: "§3. Conditions of Participation",
    html: `<p>1. Participation in the programme is conditional upon meeting the formal requirements of AWS.</p>
<p>2. The Participant is required to submit all required documents within the deadline specified by the Organiser.</p>
<p>3. Failure to meet the formal requirements or to provide the complete set of documents may result in the Participant being refused admission to the examination.</p>
<p>4. The Participant is required to comply with the procedures of the Organiser, AWS, and any other external partners involved in the delivery of the programme.</p>`,
  },
  {
    heading: "§4. Registration and Conclusion of Contract",
    html: `<p>1. Registration for the programme is effected by submitting the data necessary for enrolment or for the issuance of a sales document to <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Submission of a registration constitutes acceptance of these Terms and Conditions.</p>
<p>3. The contract is concluded upon:</p>
<ul>
<li>a. confirmation of acceptance of the registration by the Organiser,</li>
<li>b. issuance of a proforma invoice or invoice and acceptance of the registration for processing,</li>
<li>c. receipt of payment, where the Organiser has indicated such a procedure.</li>
</ul>
<p>4. The number of places is limited. Admission to the programme may be determined by the order of registrations or payments.</p>`,
  },
  {
    heading: "§5. Payments",
    html: `<p>1. Reservation of a place in the programme is conditional upon payment being made within the deadline specified by the Organiser.</p>
<p>2. Failure to make payment within the deadline may result in cancellation of the reservation.</p>
<p>3. The issuance of final documents or the transfer of data for subsequent stages of the process may be made conditional upon prior settlement of the full amount due.</p>`,
  },
  {
    heading: "§6. Withdrawal and Changes",
    html: `<p>1. Withdrawal from the programme requires the submission of an e-mail to <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Withdrawal after the conclusion of the contract entails the obligation to pay 100% of the programme fee.</p>
<p>3. The Participant's absence does not constitute grounds for a refund.</p>
<p>4. The Organiser may permit a change of Participant or the transfer of participation to another date, provided that organisational conditions and AWS requirements allow for it. Such consent requires express confirmation by the Organiser.</p>`,
  },
  {
    heading: "§7. Examination and Certification",
    html: `<p>1. AWS is responsible for the examination rules, the assessment of results, and the granting of the certificate.</p>
<p>2. Flexwelder is responsible for the organisation of the programme insofar as it falls within its control, in particular for training, logistical, and administrative matters.</p>
<p>3. Participation in the programme does not guarantee:</p>
<ul>
<li>a. admission to the examination,</li>
<li>b. passing the examination,</li>
<li>c. obtaining the AWS certificate.</li>
</ul>
<p>4. The examination result depends on the Participant's preparation and compliance with the AWS requirements.</p>`,
  },
  {
    heading: "§8. Organisational Changes",
    html: `<p>1. The Organiser reserves the right to change the date, venue, schedule, or form of the programme for organisational, technical, or other reasons beyond the Organiser's control, including decisions made by AWS.</p>
<p>2. In the event that the programme is cancelled by the Organiser, the Participant shall be entitled to participate on an alternative date or to receive a refund of 100% of the fee paid.</p>
<p>3. The Organiser's liability is limited to the refund of the programme fee. The Organiser shall not be liable for indirect costs incurred by the Participant.</p>`,
  },
  {
    heading: "§9. Right of Withdrawal",
    html: `<p>1. A consumer and a privileged entrepreneur have the right to withdraw from a distance contract within 14 days of its conclusion, unless the performance of the service commenced with their express consent before the expiry of that period.</p>
<p>2. If the Participant requests the commencement of the service before the expiry of the withdrawal period, the provisions of generally applicable law concerning services commenced before the expiry of the withdrawal period shall apply.</p>
<p>3. A notice of withdrawal shall be sent to <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> or to the registered office of the Organiser.</p>`,
  },
  {
    heading: "§10. Complaints",
    html: `<p>1. Complaints concerning the organisation of the programme shall be submitted to <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> within 14 working days from the date of completion of the programme or the date on which the programme was scheduled to take place.</p>
<p>2. The Organiser shall consider the complaint within 14 days of its receipt, and in more complex cases no later than within 30 days.</p>
<p>3. A complaint may not concern the examination result or the certification decisions of AWS.</p>`,
  },
  {
    heading: "§11. Final Provisions",
    html: `<p>1. In matters not regulated by these Terms and Conditions, the Terms and Conditions for the provision of training, examination, and educational services of Flexwelder Hub Sp. z o.o. and the provisions of Polish law shall apply.</p>
<p>2. These Terms and Conditions shall enter into force on the date indicated in their header.</p>`,
  },
];

const de = [
  {
    heading: "",
    html: `<p>Teilnahmebedingungen – Programm AWS CWI, Flexwelder Hub Sp. z o.o. Gültig ab dem 1. April 2026.</p>`,
  },
  {
    heading: "§1. Allgemeine Bestimmungen",
    html: `<p>1. Diese Teilnahmebedingungen regeln die Grundsätze der Teilnahme am Programm AWS Certified Welding Inspector (AWS CWI), das von Flexwelder Hub Sp. z o.o. organisiert wird.</p>
<p>2. Veranstalter des Programms ist Flexwelder Hub Sp. z o.o., ul. Bojkowska 35A, 44-100 Gliwice, Polen, NIP: 9662195817, E-Mail: <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>, Webseite: <a href="https://www.flexwelder.com">www.flexwelder.com</a>.</p>
<p>3. Das Programm wird in Zusammenarbeit mit der American Welding Society (AWS) durchgeführt, die für die Prüfungsverfahren und die Zertifizierung verantwortlich ist.</p>`,
  },
  {
    heading: "§2. Umfang des Programms",
    html: `<p>1. Das Programm kann insbesondere umfassen:</p>
<ul>
<li>a. Vorbereitungsschulung,</li>
<li>b. Organisation der Prüfung Part B,</li>
<li>c. Unterstützung im AWS-Bewerbungsverfahren,</li>
<li>d. Vorbereitung auf die Prüfung Part C.</li>
</ul>
<p>2. Der Umfang der jeweiligen Programmausgabe wird im Angebot oder in der dem Teilnehmer zugesandten Kommunikation festgelegt.</p>
<p>3. Die Prüfung Part C kann unabhängig in externen Prüfungszentren, einschließlich Prometric, abgelegt werden.</p>`,
  },
  {
    heading: "§3. Teilnahmevoraussetzungen",
    html: `<p>1. Voraussetzung für die Teilnahme am Programm ist die Erfüllung der formalen Anforderungen von AWS.</p>
<p>2. Der Teilnehmer ist verpflichtet, alle erforderlichen Unterlagen innerhalb der vom Veranstalter angegebenen Frist einzureichen.</p>
<p>3. Die Nichterfüllung der formalen Anforderungen oder das Fehlen vollständiger Unterlagen kann dazu führen, dass der Teilnehmer nicht zur Prüfung zugelassen wird.</p>
<p>4. Der Teilnehmer ist verpflichtet, die Verfahren des Veranstalters, von AWS sowie anderer externer Partner, die an der Durchführung des Programms beteiligt sind, einzuhalten.</p>`,
  },
  {
    heading: "§4. Anmeldung und Vertragsschluss",
    html: `<p>1. Die Anmeldung zum Programm erfolgt durch Übermittlung der für die Registrierung erforderlichen Daten oder der Daten zur Ausstellung eines Verkaufsdokuments an <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Die Übermittlung der Anmeldung gilt als Annahme dieser Teilnahmebedingungen.</p>
<p>3. Der Vertrag kommt zustande durch:</p>
<ul>
<li>a. Bestätigung der Annahme der Anmeldung durch den Veranstalter,</li>
<li>b. Ausstellung einer Proformarechnung oder Rechnung und Annahme der Anmeldung zur Bearbeitung,</li>
<li>c. Zahlungseingang, sofern der Veranstalter dieses Verfahren vorgesehen hat.</li>
</ul>
<p>4. Die Anzahl der Plätze ist begrenzt. Über die Aufnahme in das Programm kann die Reihenfolge der Anmeldungen oder Zahlungen entscheiden.</p>`,
  },
  {
    heading: "§5. Zahlungen",
    html: `<p>1. Voraussetzung für die Reservierung eines Platzes im Programm ist die Zahlung innerhalb der vom Veranstalter angegebenen Frist.</p>
<p>2. Eine nicht fristgerechte Zahlung kann zur Stornierung der Reservierung führen.</p>
<p>3. Die Ausstellung der Abschlussdokumente oder die Weitergabe von Daten für nachfolgende Verfahrensschritte kann von der vorherigen vollständigen Begleichung des fälligen Betrags abhängig gemacht werden.</p>`,
  },
  {
    heading: "§6. Rücktritt und Änderungen",
    html: `<p>1. Der Rücktritt vom Programm erfordert die Zusendung einer E-Mail an <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Ein Rücktritt nach Vertragsschluss verpflichtet zur Zahlung von 100 % der Programmgebühr.</p>
<p>3. Die Abwesenheit des Teilnehmers begründet keinen Anspruch auf Erstattung der Gebühr.</p>
<p>4. Der Veranstalter kann einen Teilnehmerwechsel oder die Übertragung der Teilnahme auf einen anderen Termin zulassen, sofern die organisatorischen Bedingungen und die Anforderungen von AWS dies erlauben. Eine solche Zustimmung bedarf der ausdrücklichen Bestätigung durch den Veranstalter.</p>`,
  },
  {
    heading: "§7. Prüfung und Zertifizierung",
    html: `<p>1. AWS ist für die Prüfungsregeln, die Bewertung der Ergebnisse und die Erteilung des Zertifikats verantwortlich.</p>
<p>2. Flexwelder ist für die Organisation des Programms im Rahmen seines Einflussbereichs verantwortlich, insbesondere für Schulungs-, Logistik- und Verwaltungsangelegenheiten.</p>
<p>3. Die Teilnahme am Programm garantiert nicht:</p>
<ul>
<li>a. die Zulassung zur Prüfung,</li>
<li>b. das Bestehen der Prüfung,</li>
<li>c. den Erhalt des AWS-Zertifikats.</li>
</ul>
<p>4. Das Prüfungsergebnis hängt von der Vorbereitung des Teilnehmers und der Erfüllung der AWS-Anforderungen ab.</p>`,
  },
  {
    heading: "§8. Organisatorische Änderungen",
    html: `<p>1. Der Veranstalter behält sich das Recht vor, Termin, Ort, Zeitplan oder Form der Programmdurchführung aus organisatorischen, technischen oder vom Veranstalter nicht zu vertretenden Gründen, einschließlich Entscheidungen von AWS, zu ändern.</p>
<p>2. Im Falle einer Absage des Programms durch den Veranstalter hat der Teilnehmer Anspruch auf Teilnahme an einem Ersatztermin oder auf Erstattung von 100 % der gezahlten Gebühr.</p>
<p>3. Die Haftung des Veranstalters beschränkt sich auf die Erstattung der Programmgebühr. Der Veranstalter haftet nicht für mittelbare Kosten, die dem Teilnehmer entstanden sind.</p>`,
  },
  {
    heading: "§9. Widerrufsrecht",
    html: `<p>1. Verbraucher und privilegierte Unternehmer haben das Recht, von einem Fernabsatzvertrag innerhalb von 14 Tagen nach dessen Abschluss zurückzutreten, es sei denn, die Leistungserbringung hat mit ihrer ausdrücklichen Zustimmung vor Ablauf dieser Frist begonnen.</p>
<p>2. Verlangt der Teilnehmer den Beginn der Leistung vor Ablauf der Widerrufsfrist, finden die allgemein geltenden gesetzlichen Bestimmungen über Dienstleistungen, die vor Ablauf der Widerrufsfrist begonnen wurden, Anwendung.</p>
<p>3. Die Widerrufserklärung ist an <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> oder an die Geschäftsadresse des Veranstalters zu senden.</p>`,
  },
  {
    heading: "§10. Reklamationen",
    html: `<p>1. Reklamationen bezüglich der Organisation des Programms sind an <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> innerhalb von 14 Arbeitstagen nach Abschluss des Programms oder nach dem Datum, an dem das Programm hätte stattfinden sollen, zu richten.</p>
<p>2. Der Veranstalter wird die Reklamation innerhalb von 14 Tagen nach deren Eingang bearbeiten, in komplexeren Fällen spätestens innerhalb von 30 Tagen.</p>
<p>3. Eine Reklamation kann sich nicht auf das Prüfungsergebnis oder Zertifizierungsentscheidungen von AWS beziehen.</p>`,
  },
  {
    heading: "§11. Schlussbestimmungen",
    html: `<p>1. In Angelegenheiten, die durch diese Teilnahmebedingungen nicht geregelt sind, gelten die Allgemeinen Geschäftsbedingungen für Schulungs-, Prüfungs- und Bildungsdienstleistungen der Flexwelder Hub Sp. z o.o. sowie die Bestimmungen des polnischen Rechts.</p>
<p>2. Diese Teilnahmebedingungen treten an dem in der Kopfzeile genannten Datum in Kraft.</p>`,
  },
];

const fr = [
  {
    heading: "",
    html: `<p>Conditions de participation – Programme AWS CWI, Flexwelder Hub Sp. z o.o. En vigueur à compter du 1er avril 2026.</p>`,
  },
  {
    heading: "§1. Dispositions générales",
    html: `<p>1. Les présentes Conditions générales définissent les règles de participation au programme AWS Certified Welding Inspector (AWS CWI) organisé par Flexwelder Hub Sp. z o.o.</p>
<p>2. L'organisateur du programme est Flexwelder Hub Sp. z o.o., ul. Bojkowska 35A, 44-100 Gliwice, Pologne, NIP : 9662195817, e-mail : <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>, site internet : <a href="https://www.flexwelder.com">www.flexwelder.com</a>.</p>
<p>3. Le programme est réalisé en coopération avec l'American Welding Society (AWS), qui est responsable des procédures d'examen et de la certification.</p>`,
  },
  {
    heading: "§2. Portée du programme",
    html: `<p>1. Le programme peut comprendre notamment :</p>
<ul>
<li>a. une formation préparatoire,</li>
<li>b. l'organisation de l'examen Part B,</li>
<li>c. un accompagnement dans le processus de candidature AWS,</li>
<li>d. la préparation à l'examen Part C.</li>
</ul>
<p>2. La portée de chaque édition du programme est définie dans l'offre ou la communication adressée au Participant.</p>
<p>3. L'examen Part C peut être passé de manière indépendante dans des centres d'examen externes, y compris Prometric.</p>`,
  },
  {
    heading: "§3. Conditions de participation",
    html: `<p>1. La participation au programme est subordonnée au respect des exigences formelles d'AWS.</p>
<p>2. Le Participant est tenu de fournir l'ensemble des documents requis dans le délai indiqué par l'Organisateur.</p>
<p>3. Le non-respect des exigences formelles ou l'absence de documents complets peut entraîner le refus d'admission à l'examen.</p>
<p>4. Le Participant est tenu de respecter les procédures de l'Organisateur, d'AWS et de tout autre partenaire externe participant à la réalisation du programme.</p>`,
  },
  {
    heading: "§4. Inscription et conclusion du contrat",
    html: `<p>1. L'inscription au programme s'effectue par l'envoi des données nécessaires à l'enregistrement ou des données requises pour l'émission d'un document de vente à l'adresse <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. L'envoi de l'inscription vaut acceptation des présentes Conditions générales.</p>
<p>3. Le contrat est conclu au moment :</p>
<ul>
<li>a. de la confirmation de l'acceptation de l'inscription par l'Organisateur,</li>
<li>b. de l'émission d'une facture proforma ou d'une facture et de l'acceptation de l'inscription pour traitement,</li>
<li>c. de la réception du paiement, lorsque l'Organisateur a indiqué cette procédure.</li>
</ul>
<p>4. Le nombre de places est limité. L'admission au programme peut être déterminée par l'ordre des inscriptions ou des paiements.</p>`,
  },
  {
    heading: "§5. Paiements",
    html: `<p>1. La réservation d'une place dans le programme est subordonnée au paiement dans le délai indiqué par l'Organisateur.</p>
<p>2. Le défaut de paiement dans le délai imparti peut entraîner l'annulation de la réservation.</p>
<p>3. La délivrance des documents finaux ou la transmission des données pour les étapes ultérieures du processus peut être subordonnée au règlement préalable de l'intégralité du montant dû.</p>`,
  },
  {
    heading: "§6. Désistement et modifications",
    html: `<p>1. Le désistement du programme nécessite l'envoi d'un e-mail à l'adresse <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Le désistement après la conclusion du contrat entraîne l'obligation de payer 100 % du prix du programme.</p>
<p>3. L'absence du Participant ne constitue pas un motif de remboursement.</p>
<p>4. L'Organisateur peut autoriser un changement de Participant ou le transfert de la participation à une autre date, sous réserve que les conditions organisationnelles et les exigences d'AWS le permettent. Un tel accord nécessite une confirmation expresse de l'Organisateur.</p>`,
  },
  {
    heading: "§7. Examen et certification",
    html: `<p>1. AWS est responsable des règles d'examen, de l'évaluation des résultats et de la délivrance du certificat.</p>
<p>2. Flexwelder est responsable de l'organisation du programme dans la mesure où celle-ci relève de son contrôle, en particulier pour les questions de formation, de logistique et d'administration.</p>
<p>3. La participation au programme ne garantit pas :</p>
<ul>
<li>a. l'admission à l'examen,</li>
<li>b. la réussite de l'examen,</li>
<li>c. l'obtention du certificat AWS.</li>
</ul>
<p>4. Le résultat de l'examen dépend de la préparation du Participant et du respect des exigences d'AWS.</p>`,
  },
  {
    heading: "§8. Modifications organisationnelles",
    html: `<p>1. L'Organisateur se réserve le droit de modifier la date, le lieu, le calendrier ou la forme de réalisation du programme pour des raisons organisationnelles, techniques ou indépendantes de sa volonté, y compris des décisions prises par AWS.</p>
<p>2. En cas d'annulation du programme par l'Organisateur, le Participant a droit à une participation à une date ultérieure ou au remboursement de 100 % de la somme versée.</p>
<p>3. La responsabilité de l'Organisateur se limite au remboursement du prix du programme. L'Organisateur n'est pas responsable des coûts indirects supportés par le Participant.</p>`,
  },
  {
    heading: "§9. Droit de rétractation",
    html: `<p>1. Le consommateur et l'entrepreneur privilégié ont le droit de se rétracter d'un contrat conclu à distance dans un délai de 14 jours à compter de sa conclusion, sauf si l'exécution de la prestation a commencé avec leur consentement exprès avant l'expiration de ce délai.</p>
<p>2. Si le Participant demande le commencement de la prestation avant l'expiration du délai de rétractation, les dispositions du droit commun relatives aux services commencés avant l'expiration du délai de rétractation s'appliquent.</p>
<p>3. La déclaration de rétractation doit être envoyée à <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> ou à l'adresse du siège social de l'Organisateur.</p>`,
  },
  {
    heading: "§10. Réclamations",
    html: `<p>1. Les réclamations concernant l'organisation du programme doivent être adressées à <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> dans un délai de 14 jours ouvrables à compter de la date de fin du programme ou de la date à laquelle le programme devait avoir lieu.</p>
<p>2. L'Organisateur examinera la réclamation dans un délai de 14 jours à compter de sa réception et, dans les cas plus complexes, au plus tard dans un délai de 30 jours.</p>
<p>3. Une réclamation ne peut porter sur le résultat de l'examen ni sur les décisions de certification d'AWS.</p>`,
  },
  {
    heading: "§11. Dispositions finales",
    html: `<p>1. Pour les questions non régies par les présentes Conditions générales, les Conditions générales de prestation de services de formation, d'examen et d'éducation de Flexwelder Hub Sp. z o.o. ainsi que les dispositions du droit polonais s'appliquent.</p>
<p>2. Les présentes Conditions générales entrent en vigueur à la date indiquée dans leur en-tête.</p>`,
  },
];

const es = [
  {
    heading: "",
    html: `<p>Condiciones de participación – Programa AWS CWI, Flexwelder Hub Sp. z o.o. Vigente desde el 1 de abril de 2026.</p>`,
  },
  {
    heading: "§1. Disposiciones generales",
    html: `<p>1. Las presentes Condiciones regulan las normas de participación en el programa AWS Certified Welding Inspector (AWS CWI) organizado por Flexwelder Hub Sp. z o.o.</p>
<p>2. El organizador del programa es Flexwelder Hub Sp. z o.o., ul. Bojkowska 35A, 44-100 Gliwice, Polonia, NIP: 9662195817, correo electrónico: <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>, sitio web: <a href="https://www.flexwelder.com">www.flexwelder.com</a>.</p>
<p>3. El programa se realiza en cooperación con la American Welding Society (AWS), que es responsable de los procedimientos de examen y de la certificación.</p>`,
  },
  {
    heading: "§2. Alcance del programa",
    html: `<p>1. El programa puede incluir, en particular:</p>
<ul>
<li>a. formación preparatoria,</li>
<li>b. organización del examen Part B,</li>
<li>c. apoyo en el proceso de solicitud ante AWS,</li>
<li>d. preparación para el examen Part C.</li>
</ul>
<p>2. El alcance de cada edición del programa se determina en la oferta o en la comunicación remitida al Participante.</p>
<p>3. El examen Part C puede realizarse de forma independiente en centros de examen externos, incluido Prometric.</p>`,
  },
  {
    heading: "§3. Requisitos de participación",
    html: `<p>1. La participación en el programa está condicionada al cumplimiento de los requisitos formales de AWS.</p>
<p>2. El Participante está obligado a entregar la totalidad de los documentos requeridos en el plazo indicado por el Organizador.</p>
<p>3. El incumplimiento de los requisitos formales o la falta de documentación completa puede dar lugar a la no admisión al examen.</p>
<p>4. El Participante está obligado a cumplir con los procedimientos del Organizador, de AWS y de cualquier otro socio externo que participe en la ejecución del programa.</p>`,
  },
  {
    heading: "§4. Inscripción y celebración del contrato",
    html: `<p>1. La inscripción en el programa se efectúa mediante el envío de los datos necesarios para el registro o de los datos para la emisión de un documento de venta a la dirección <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. El envío de la inscripción implica la aceptación de las presentes Condiciones.</p>
<p>3. El contrato se celebra en el momento de:</p>
<ul>
<li>a. la confirmación de la aceptación de la inscripción por parte del Organizador,</li>
<li>b. la emisión de una factura proforma o factura y la aceptación de la inscripción para su tramitación,</li>
<li>c. la recepción del pago, cuando el Organizador haya indicado dicho procedimiento.</li>
</ul>
<p>4. El número de plazas es limitado. La admisión al programa puede determinarse por el orden de las inscripciones o de los pagos.</p>`,
  },
  {
    heading: "§5. Pagos",
    html: `<p>1. La reserva de una plaza en el programa está condicionada al pago en el plazo indicado por el Organizador.</p>
<p>2. La falta de pago en el plazo establecido puede dar lugar a la anulación de la reserva.</p>
<p>3. La entrega de los documentos finales o la transmisión de datos para las etapas posteriores del proceso puede quedar supeditada al pago previo de la totalidad del importe adeudado.</p>`,
  },
  {
    heading: "§6. Renuncia y modificaciones",
    html: `<p>1. La renuncia a la participación en el programa requiere el envío de un correo electrónico a <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. La renuncia tras la celebración del contrato conlleva la obligación de abonar el 100 % del precio del programa.</p>
<p>3. La ausencia del Participante no constituye motivo de reembolso.</p>
<p>4. El Organizador podrá autorizar un cambio de Participante o la transferencia de la participación a otra fecha, siempre que las condiciones organizativas y los requisitos de AWS lo permitan. Dicha autorización requiere la confirmación expresa del Organizador.</p>`,
  },
  {
    heading: "§7. Examen y certificación",
    html: `<p>1. AWS es responsable de las normas de examen, la evaluación de los resultados y la concesión del certificado.</p>
<p>2. Flexwelder es responsable de la organización del programa en la medida en que se encuentre bajo su control, en particular en lo que respecta a las cuestiones de formación, logística y administración.</p>
<p>3. La participación en el programa no garantiza:</p>
<ul>
<li>a. la admisión al examen,</li>
<li>b. la aprobación del examen,</li>
<li>c. la obtención del certificado AWS.</li>
</ul>
<p>4. El resultado del examen depende de la preparación del Participante y del cumplimiento de los requisitos de AWS.</p>`,
  },
  {
    heading: "§8. Cambios organizativos",
    html: `<p>1. El Organizador se reserva el derecho de modificar la fecha, el lugar, el calendario o la forma de ejecución del programa por razones organizativas, técnicas o ajenas al Organizador, incluidas las decisiones adoptadas por AWS.</p>
<p>2. En caso de cancelación del programa por parte del Organizador, el Participante tendrá derecho a participar en una fecha alternativa o a obtener el reembolso del 100 % del importe abonado.</p>
<p>3. La responsabilidad del Organizador se limita al reembolso del precio del programa. El Organizador no será responsable de los costes indirectos en que haya incurrido el Participante.</p>`,
  },
  {
    heading: "§9. Derecho de desistimiento",
    html: `<p>1. El consumidor y el empresario privilegiado tienen derecho a desistir de un contrato celebrado a distancia en un plazo de 14 días a partir de su celebración, salvo que la prestación del servicio haya comenzado con su consentimiento expreso antes de la expiración de dicho plazo.</p>
<p>2. Si el Participante solicita el inicio de la prestación antes de que expire el plazo de desistimiento, serán de aplicación las disposiciones del derecho de aplicación general relativas a los servicios iniciados antes de la expiración del plazo de desistimiento.</p>
<p>3. La declaración de desistimiento deberá enviarse a <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> o a la dirección del domicilio social del Organizador.</p>`,
  },
  {
    heading: "§10. Reclamaciones",
    html: `<p>1. Las reclamaciones relativas a la organización del programa deberán dirigirse a <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> en un plazo de 14 días hábiles a partir de la fecha de finalización del programa o de la fecha en que este debía celebrarse.</p>
<p>2. El Organizador resolverá la reclamación en un plazo de 14 días desde su recepción y, en los casos más complejos, en un plazo no superior a 30 días.</p>
<p>3. Una reclamación no podrá referirse al resultado del examen ni a las decisiones de certificación de AWS.</p>`,
  },
  {
    heading: "§11. Disposiciones finales",
    html: `<p>1. En las cuestiones no reguladas por las presentes Condiciones, serán de aplicación las Condiciones de prestación de servicios de formación, examen y educación de Flexwelder Hub Sp. z o.o. y las disposiciones del derecho polaco.</p>
<p>2. Las presentes Condiciones entran en vigor en la fecha indicada en su encabezamiento.</p>`,
  },
];

const it = [
  {
    heading: "",
    html: `<p>Condizioni di partecipazione – Programma AWS CWI, Flexwelder Hub Sp. z o.o. In vigore dal 1° aprile 2026.</p>`,
  },
  {
    heading: "§1. Disposizioni generali",
    html: `<p>1. Le presenti Condizioni definiscono le regole di partecipazione al programma AWS Certified Welding Inspector (AWS CWI) organizzato da Flexwelder Hub Sp. z o.o.</p>
<p>2. L'organizzatore del programma è Flexwelder Hub Sp. z o.o., ul. Bojkowska 35A, 44-100 Gliwice, Polonia, NIP: 9662195817, e-mail: <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>, sito web: <a href="https://www.flexwelder.com">www.flexwelder.com</a>.</p>
<p>3. Il programma è realizzato in collaborazione con l'American Welding Society (AWS), che è responsabile delle procedure d'esame e della certificazione.</p>`,
  },
  {
    heading: "§2. Ambito del programma",
    html: `<p>1. Il programma può comprendere in particolare:</p>
<ul>
<li>a. formazione preparatoria,</li>
<li>b. organizzazione dell'esame Part B,</li>
<li>c. supporto nel processo di candidatura AWS,</li>
<li>d. preparazione all'esame Part C.</li>
</ul>
<p>2. L'ambito di ciascuna edizione del programma è definito nell'offerta o nella comunicazione inviata al Partecipante.</p>
<p>3. L'esame Part C può essere sostenuto in modo indipendente presso centri d'esame esterni, incluso Prometric.</p>`,
  },
  {
    heading: "§3. Requisiti di partecipazione",
    html: `<p>1. La partecipazione al programma è subordinata al soddisfacimento dei requisiti formali di AWS.</p>
<p>2. Il Partecipante è tenuto a fornire tutta la documentazione richiesta entro il termine indicato dall'Organizzatore.</p>
<p>3. Il mancato soddisfacimento dei requisiti formali o la mancanza della documentazione completa può comportare la non ammissione all'esame.</p>
<p>4. Il Partecipante è tenuto a rispettare le procedure dell'Organizzatore, di AWS e di qualsiasi altro partner esterno coinvolto nella realizzazione del programma.</p>`,
  },
  {
    heading: "§4. Iscrizione e conclusione del contratto",
    html: `<p>1. L'iscrizione al programma avviene mediante l'invio dei dati necessari alla registrazione o dei dati per l'emissione di un documento di vendita all'indirizzo <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. L'invio dell'iscrizione costituisce accettazione delle presenti Condizioni.</p>
<p>3. Il contratto è concluso al momento:</p>
<ul>
<li>a. della conferma dell'accettazione dell'iscrizione da parte dell'Organizzatore,</li>
<li>b. dell'emissione di una fattura proforma o fattura e dell'accettazione dell'iscrizione per l'elaborazione,</li>
<li>c. del ricevimento del pagamento, qualora l'Organizzatore abbia indicato tale procedura.</li>
</ul>
<p>4. Il numero di posti è limitato. L'ammissione al programma può essere determinata dall'ordine delle iscrizioni o dei pagamenti.</p>`,
  },
  {
    heading: "§5. Pagamenti",
    html: `<p>1. La prenotazione di un posto nel programma è subordinata al pagamento entro il termine indicato dall'Organizzatore.</p>
<p>2. Il mancato pagamento entro il termine può comportare l'annullamento della prenotazione.</p>
<p>3. Il rilascio dei documenti finali o la trasmissione dei dati per le fasi successive del processo può essere subordinato al previo pagamento integrale dell'importo dovuto.</p>`,
  },
  {
    heading: "§6. Rinuncia e modifiche",
    html: `<p>1. La rinuncia alla partecipazione al programma richiede l'invio di un'e-mail all'indirizzo <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. La rinuncia dopo la conclusione del contratto comporta l'obbligo di corrispondere il 100% del prezzo del programma.</p>
<p>3. L'assenza del Partecipante non costituisce motivo di rimborso.</p>
<p>4. L'Organizzatore può autorizzare la sostituzione del Partecipante o il trasferimento della partecipazione ad un'altra data, a condizione che le condizioni organizzative e i requisiti di AWS lo consentano. Tale autorizzazione richiede la conferma espressa dell'Organizzatore.</p>`,
  },
  {
    heading: "§7. Esame e certificazione",
    html: `<p>1. AWS è responsabile delle regole d'esame, della valutazione dei risultati e del rilascio del certificato.</p>
<p>2. Flexwelder è responsabile dell'organizzazione del programma nella misura in cui rientra nel suo controllo, in particolare per le questioni relative alla formazione, alla logistica e all'amministrazione.</p>
<p>3. La partecipazione al programma non garantisce:</p>
<ul>
<li>a. l'ammissione all'esame,</li>
<li>b. il superamento dell'esame,</li>
<li>c. l'ottenimento del certificato AWS.</li>
</ul>
<p>4. Il risultato dell'esame dipende dalla preparazione del Partecipante e dal rispetto dei requisiti di AWS.</p>`,
  },
  {
    heading: "§8. Modifiche organizzative",
    html: `<p>1. L'Organizzatore si riserva il diritto di modificare la data, il luogo, il calendario o la forma di realizzazione del programma per ragioni organizzative, tecniche o indipendenti dalla volontà dell'Organizzatore, comprese le decisioni adottate da AWS.</p>
<p>2. In caso di annullamento del programma da parte dell'Organizzatore, il Partecipante ha diritto a partecipare in una data alternativa o al rimborso del 100% della quota versata.</p>
<p>3. La responsabilità dell'Organizzatore è limitata al rimborso del prezzo del programma. L'Organizzatore non è responsabile dei costi indiretti sostenuti dal Partecipante.</p>`,
  },
  {
    heading: "§9. Diritto di recesso",
    html: `<p>1. Il consumatore e l'imprenditore privilegiato hanno il diritto di recedere da un contratto concluso a distanza entro 14 giorni dalla sua conclusione, salvo che l'esecuzione della prestazione sia iniziata con il loro consenso espresso prima della scadenza di tale termine.</p>
<p>2. Qualora il Partecipante richieda l'inizio della prestazione prima della scadenza del termine di recesso, si applicano le disposizioni di legge generalmente applicabili relative ai servizi iniziati prima della scadenza del termine di recesso.</p>
<p>3. La dichiarazione di recesso deve essere inviata a <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> o all'indirizzo della sede legale dell'Organizzatore.</p>`,
  },
  {
    heading: "§10. Reclami",
    html: `<p>1. I reclami relativi all'organizzazione del programma devono essere presentati all'indirizzo <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> entro 14 giorni lavorativi dalla data di conclusione del programma o dalla data in cui il programma avrebbe dovuto svolgersi.</p>
<p>2. L'Organizzatore esaminerà il reclamo entro 14 giorni dal suo ricevimento e, nei casi più complessi, entro un termine non superiore a 30 giorni.</p>
<p>3. Un reclamo non può riguardare il risultato dell'esame né le decisioni di certificazione di AWS.</p>`,
  },
  {
    heading: "§11. Disposizioni finali",
    html: `<p>1. Per le questioni non disciplinate dalle presenti Condizioni, si applicano le Condizioni generali di prestazione dei servizi di formazione, esame ed educazione di Flexwelder Hub Sp. z o.o. e le disposizioni del diritto polacco.</p>
<p>2. Le presenti Condizioni entrano in vigore alla data indicata nella loro intestazione.</p>`,
  },
];

const nl = [
  {
    heading: "",
    html: `<p>Deelnamevoorwaarden – Programma AWS CWI, Flexwelder Hub Sp. z o.o. Van kracht vanaf 1 april 2026.</p>`,
  },
  {
    heading: "§1. Algemene bepalingen",
    html: `<p>1. Deze Voorwaarden regelen de deelname aan het programma AWS Certified Welding Inspector (AWS CWI), georganiseerd door Flexwelder Hub Sp. z o.o.</p>
<p>2. De organisator van het programma is Flexwelder Hub Sp. z o.o., ul. Bojkowska 35A, 44-100 Gliwice, Polen, NIP: 9662195817, e-mail: <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>, website: <a href="https://www.flexwelder.com">www.flexwelder.com</a>.</p>
<p>3. Het programma wordt uitgevoerd in samenwerking met de American Welding Society (AWS), die verantwoordelijk is voor de examenprocedures en certificering.</p>`,
  },
  {
    heading: "§2. Omvang van het programma",
    html: `<p>1. Het programma kan met name omvatten:</p>
<ul>
<li>a. voorbereidende training,</li>
<li>b. organisatie van het examen Part B,</li>
<li>c. ondersteuning bij het AWS-aanvraagproces,</li>
<li>d. voorbereiding op het examen Part C.</li>
</ul>
<p>2. De omvang van elke editie van het programma wordt vastgesteld in het aanbod of de communicatie die aan de Deelnemer wordt toegezonden.</p>
<p>3. Het examen Part C kan onafhankelijk worden afgelegd bij externe examencentra, waaronder Prometric.</p>`,
  },
  {
    heading: "§3. Deelnamevoorwaarden",
    html: `<p>1. Deelname aan het programma is afhankelijk van het voldoen aan de formele vereisten van AWS.</p>
<p>2. De Deelnemer is verplicht alle vereiste documenten in te dienen binnen de door de Organisator aangegeven termijn.</p>
<p>3. Het niet voldoen aan de formele vereisten of het ontbreken van volledige documentatie kan ertoe leiden dat de Deelnemer niet tot het examen wordt toegelaten.</p>
<p>4. De Deelnemer is verplicht de procedures van de Organisator, AWS en eventuele andere externe partners die bij de uitvoering van het programma betrokken zijn, na te leven.</p>`,
  },
  {
    heading: "§4. Inschrijving en totstandkoming van de overeenkomst",
    html: `<p>1. Inschrijving voor het programma geschiedt door het toezenden van de voor de registratie benodigde gegevens of de gegevens voor het opstellen van een verkoopdocument aan <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Het indienen van een inschrijving houdt aanvaarding van deze Voorwaarden in.</p>
<p>3. De overeenkomst komt tot stand op het moment van:</p>
<ul>
<li>a. bevestiging van de aanvaarding van de inschrijving door de Organisator,</li>
<li>b. uitgifte van een proformafactuur of factuur en aanvaarding van de inschrijving ter verwerking,</li>
<li>c. ontvangst van de betaling, indien de Organisator deze procedure heeft aangegeven.</li>
</ul>
<p>4. Het aantal plaatsen is beperkt. Toelating tot het programma kan worden bepaald door de volgorde van inschrijvingen of betalingen.</p>`,
  },
  {
    heading: "§5. Betalingen",
    html: `<p>1. Reservering van een plaats in het programma is afhankelijk van betaling binnen de door de Organisator aangegeven termijn.</p>
<p>2. Het uitblijven van betaling binnen de gestelde termijn kan leiden tot annulering van de reservering.</p>
<p>3. De afgifte van einddocumenten of de overdracht van gegevens voor volgende fasen van het proces kan afhankelijk worden gesteld van voorafgaande volledige voldoening van het verschuldigde bedrag.</p>`,
  },
  {
    heading: "§6. Annulering en wijzigingen",
    html: `<p>1. Annulering van deelname aan het programma vereist het verzenden van een e-mail aan <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Annulering na de totstandkoming van de overeenkomst brengt de verplichting met zich mee om 100% van de programmaprijs te betalen.</p>
<p>3. Afwezigheid van de Deelnemer vormt geen grond voor terugbetaling.</p>
<p>4. De Organisator kan een wijziging van Deelnemer of de overdracht van deelname naar een andere datum toestaan, mits de organisatorische omstandigheden en de vereisten van AWS dit toelaten. Een dergelijke toestemming vereist uitdrukkelijke bevestiging door de Organisator.</p>`,
  },
  {
    heading: "§7. Examen en certificering",
    html: `<p>1. AWS is verantwoordelijk voor de examenregels, de beoordeling van de resultaten en de verlening van het certificaat.</p>
<p>2. Flexwelder is verantwoordelijk voor de organisatie van het programma voor zover dit binnen zijn controle valt, in het bijzonder voor opleidings-, logistieke en administratieve aangelegenheden.</p>
<p>3. Deelname aan het programma garandeert niet:</p>
<ul>
<li>a. toelating tot het examen,</li>
<li>b. het slagen voor het examen,</li>
<li>c. het verkrijgen van het AWS-certificaat.</li>
</ul>
<p>4. Het examenresultaat is afhankelijk van de voorbereiding van de Deelnemer en de naleving van de vereisten van AWS.</p>`,
  },
  {
    heading: "§8. Organisatorische wijzigingen",
    html: `<p>1. De Organisator behoudt zich het recht voor om de datum, locatie, het schema of de vorm van uitvoering van het programma te wijzigen om organisatorische, technische of buiten de macht van de Organisator liggende redenen, met inbegrip van beslissingen van AWS.</p>
<p>2. In geval van annulering van het programma door de Organisator heeft de Deelnemer recht op deelname op een alternatieve datum of op terugbetaling van 100% van het betaalde bedrag.</p>
<p>3. De aansprakelijkheid van de Organisator is beperkt tot de terugbetaling van de programmaprijs. De Organisator is niet aansprakelijk voor indirecte kosten die door de Deelnemer zijn gemaakt.</p>`,
  },
  {
    heading: "§9. Herroepingsrecht",
    html: `<p>1. Een consument en een bevoorrechte ondernemer hebben het recht om een overeenkomst op afstand binnen 14 dagen na de sluiting ervan te herroepen, tenzij de uitvoering van de dienst met hun uitdrukkelijke toestemming vóór het verstrijken van die termijn is begonnen.</p>
<p>2. Indien de Deelnemer verzoekt om aanvang van de dienstverlening vóór het verstrijken van de herroepingstermijn, zijn de algemeen geldende wettelijke bepalingen inzake diensten die vóór het verstrijken van de herroepingstermijn zijn aangevangen van toepassing.</p>
<p>3. De herroepingsverklaring dient te worden verzonden aan <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> of aan het adres van de statutaire zetel van de Organisator.</p>`,
  },
  {
    heading: "§10. Klachten",
    html: `<p>1. Klachten betreffende de organisatie van het programma dienen te worden ingediend bij <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> binnen 14 werkdagen na de datum van afronding van het programma of de datum waarop het programma had moeten plaatsvinden.</p>
<p>2. De Organisator zal de klacht behandelen binnen 14 dagen na ontvangst en in meer complexe gevallen uiterlijk binnen 30 dagen.</p>
<p>3. Een klacht kan geen betrekking hebben op het examenresultaat of op certificeringsbeslissingen van AWS.</p>`,
  },
  {
    heading: "§11. Slotbepalingen",
    html: `<p>1. Op zaken die niet door deze Voorwaarden worden geregeld, zijn de Algemene Voorwaarden voor de verlening van opleidings-, examen- en educatieve diensten van Flexwelder Hub Sp. z o.o. en de bepalingen van het Pools recht van toepassing.</p>
<p>2. Deze Voorwaarden treden in werking op de datum vermeld in de koptekst.</p>`,
  },
];

const uk = [
  {
    heading: "",
    html: `<p>Умови участі – Програма AWS CWI, Flexwelder Hub Sp. z o.o. Чинні з 1 квітня 2026 року.</p>`,
  },
  {
    heading: "§1. Загальні положення",
    html: `<p>1. Ці Умови визначають правила участі у програмі AWS Certified Welding Inspector (AWS CWI), що організовується Flexwelder Hub Sp. z o.o.</p>
<p>2. Організатором програми є Flexwelder Hub Sp. z o.o., ul. Bojkowska 35A, 44-100 Gliwice, Польща, NIP: 9662195817, електронна пошта: <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>, вебсайт: <a href="https://www.flexwelder.com">www.flexwelder.com</a>.</p>
<p>3. Програма реалізується у співпраці з American Welding Society (AWS), яке відповідає за екзаменаційні процедури та сертифікацію.</p>`,
  },
  {
    heading: "§2. Обсяг програми",
    html: `<p>1. Програма може включати, зокрема:</p>
<ul>
<li>a. підготовче навчання,</li>
<li>b. організацію іспиту Part B,</li>
<li>c. підтримку у процесі подання заявки до AWS,</li>
<li>d. підготовку до іспиту Part C.</li>
</ul>
<p>2. Обсяг кожного випуску програми визначається в пропозиції або повідомленні, надісланому Учаснику.</p>
<p>3. Іспит Part C може бути складений незалежно у зовнішніх екзаменаційних центрах, включаючи Prometric.</p>`,
  },
  {
    heading: "§3. Умови участі",
    html: `<p>1. Умовою участі у програмі є виконання формальних вимог AWS.</p>
<p>2. Учасник зобов'язаний надати повний комплект необхідних документів у строк, визначений Організатором.</p>
<p>3. Невиконання формальних вимог або відсутність повного комплекту документів може призвести до недопущення до іспиту.</p>
<p>4. Учасник зобов'язаний дотримуватися процедур Організатора, AWS та інших зовнішніх партнерів, залучених до реалізації програми.</p>`,
  },
  {
    heading: "§4. Реєстрація та укладення договору",
    html: `<p>1. Реєстрація для участі у програмі здійснюється шляхом надсилання даних, необхідних для реєстрації, або даних для виставлення документа продажу на адресу <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Надсилання реєстраційної заявки означає прийняття цих Умов.</p>
<p>3. Договір вважається укладеним з моменту:</p>
<ul>
<li>a. підтвердження прийняття реєстрації Організатором,</li>
<li>b. виставлення рахунку-проформи або рахунку та прийняття реєстрації до виконання,</li>
<li>c. отримання оплати, якщо Організатор визначив такий порядок.</li>
</ul>
<p>4. Кількість місць обмежена. Прийняття до програми може визначатися черговістю реєстрацій або оплат.</p>`,
  },
  {
    heading: "§5. Оплата",
    html: `<p>1. Умовою бронювання місця у програмі є здійснення оплати у строк, визначений Організатором.</p>
<p>2. Несвоєчасна оплата може призвести до анулювання бронювання.</p>
<p>3. Видача підсумкових документів або передача даних для наступних етапів процесу може бути обумовлена попередньою повною сплатою належної суми.</p>`,
  },
  {
    heading: "§6. Відмова та зміни",
    html: `<p>1. Відмова від участі у програмі вимагає надсилання електронного листа на адресу <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Відмова після укладення договору тягне за собою обов'язок сплатити 100% вартості програми.</p>
<p>3. Відсутність Учасника не є підставою для повернення оплати.</p>
<p>4. Організатор може дозволити заміну Учасника або перенесення участі на іншу дату, якщо це дозволяють організаційні умови та вимоги AWS. Така згода вимагає чіткого підтвердження з боку Організатора.</p>`,
  },
  {
    heading: "§7. Іспит та сертифікація",
    html: `<p>1. AWS відповідає за правила проведення іспиту, оцінювання результатів та присвоєння сертифіката.</p>
<p>2. Flexwelder відповідає за організацію програми в межах своєї компетенції, зокрема за навчальні, логістичні та адміністративні питання.</p>
<p>3. Участь у програмі не гарантує:</p>
<ul>
<li>a. допуску до іспиту,</li>
<li>b. складення іспиту,</li>
<li>c. отримання сертифіката AWS.</li>
</ul>
<p>4. Результат іспиту залежить від підготовки Учасника та виконання вимог AWS.</p>`,
  },
  {
    heading: "§8. Організаційні зміни",
    html: `<p>1. Організатор залишає за собою право змінити дату, місце, розклад або форму проведення програми з організаційних, технічних або незалежних від Організатора причин, включаючи рішення AWS.</p>
<p>2. У разі скасування програми Організатором Учасник має право на участь в іншу дату або на повернення 100% сплаченої суми.</p>
<p>3. Відповідальність Організатора обмежується поверненням вартості програми. Організатор не несе відповідальності за непрямі витрати, понесені Учасником.</p>`,
  },
  {
    heading: "§9. Право на відмову від договору",
    html: `<p>1. Споживач та привілейований підприємець мають право відмовитися від договору, укладеного на відстані, протягом 14 днів з дня його укладення, за винятком випадків, коли надання послуги розпочалося за їхньою чіткою згодою до закінчення цього строку.</p>
<p>2. Якщо Учасник вимагає початку надання послуги до закінчення строку для відмови, застосовуються загальнообов'язкові норми права щодо послуг, розпочатих до закінчення строку для відмови.</p>
<p>3. Заяву про відмову слід надіслати на адресу <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> або на адресу місцезнаходження Організатора.</p>`,
  },
  {
    heading: "§10. Рекламації",
    html: `<p>1. Рекламації щодо організації програми слід подавати на адресу <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> протягом 14 робочих днів з дня завершення програми або дня, на який було заплановано програму.</p>
<p>2. Організатор розгляне рекламацію протягом 14 днів з дня її отримання, а в більш складних випадках — не пізніше ніж протягом 30 днів.</p>
<p>3. Рекламація не може стосуватися результату іспиту або сертифікаційних рішень AWS.</p>`,
  },
  {
    heading: "§11. Заключні положення",
    html: `<p>1. У питаннях, не врегульованих цими Умовами, застосовуються Умови надання навчальних, екзаменаційних та освітніх послуг Flexwelder Hub Sp. z o.o. та норми польського законодавства.</p>
<p>2. Ці Умови набирають чинності з дати, зазначеної в їхньому заголовку.</p>`,
  },
];

const ru = [
  {
    heading: "",
    html: `<p>Условия участия – Программа AWS CWI, Flexwelder Hub Sp. z o.o. Действует с 1 апреля 2026 года.</p>`,
  },
  {
    heading: "§1. Общие положения",
    html: `<p>1. Настоящие Условия определяют правила участия в программе AWS Certified Welding Inspector (AWS CWI), организуемой Flexwelder Hub Sp. z o.o.</p>
<p>2. Организатором программы является Flexwelder Hub Sp. z o.o., ul. Bojkowska 35A, 44-100 Gliwice, Польша, NIP: 9662195817, электронная почта: <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>, веб-сайт: <a href="https://www.flexwelder.com">www.flexwelder.com</a>.</p>
<p>3. Программа реализуется в сотрудничестве с American Welding Society (AWS), которое отвечает за экзаменационные процедуры и сертификацию.</p>`,
  },
  {
    heading: "§2. Объём программы",
    html: `<p>1. Программа может включать, в частности:</p>
<ul>
<li>a. подготовительное обучение,</li>
<li>b. организацию экзамена Part B,</li>
<li>c. поддержку в процессе подачи заявки в AWS,</li>
<li>d. подготовку к экзамену Part C.</li>
</ul>
<p>2. Объём каждого выпуска программы определяется в предложении или сообщении, направленном Участнику.</p>
<p>3. Экзамен Part C может быть сдан самостоятельно во внешних экзаменационных центрах, включая Prometric.</p>`,
  },
  {
    heading: "§3. Условия участия",
    html: `<p>1. Условием участия в программе является выполнение формальных требований AWS.</p>
<p>2. Участник обязан предоставить полный комплект необходимых документов в срок, установленный Организатором.</p>
<p>3. Невыполнение формальных требований или отсутствие полного комплекта документов может повлечь недопуск к экзамену.</p>
<p>4. Участник обязан соблюдать процедуры Организатора, AWS и иных внешних партнёров, участвующих в реализации программы.</p>`,
  },
  {
    heading: "§4. Регистрация и заключение договора",
    html: `<p>1. Регистрация для участия в программе осуществляется путём направления данных, необходимых для регистрации, или данных для выставления документа продажи на адрес <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Направление регистрационной заявки означает принятие настоящих Условий.</p>
<p>3. Договор считается заключённым с момента:</p>
<ul>
<li>a. подтверждения принятия регистрации Организатором,</li>
<li>b. выставления счёта-проформы или счёта и принятия регистрации к исполнению,</li>
<li>c. поступления оплаты, если Организатор предусмотрел такой порядок.</li>
</ul>
<p>4. Количество мест ограничено. Приём в программу может определяться очерёдностью регистраций или оплат.</p>`,
  },
  {
    heading: "§5. Оплата",
    html: `<p>1. Условием бронирования места в программе является осуществление оплаты в срок, установленный Организатором.</p>
<p>2. Неуплата в установленный срок может повлечь аннулирование бронирования.</p>
<p>3. Выдача итоговых документов или передача данных для последующих этапов процесса может быть обусловлена предварительной полной оплатой причитающейся суммы.</p>`,
  },
  {
    heading: "§6. Отказ от участия и изменения",
    html: `<p>1. Отказ от участия в программе требует направления электронного письма на адрес <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a>.</p>
<p>2. Отказ после заключения договора влечёт обязанность оплатить 100% стоимости программы.</p>
<p>3. Неявка Участника не является основанием для возврата оплаты.</p>
<p>4. Организатор может допустить замену Участника или перенос участия на другую дату, если это позволяют организационные условия и требования AWS. Такое согласие требует явного подтверждения со стороны Организатора.</p>`,
  },
  {
    heading: "§7. Экзамен и сертификация",
    html: `<p>1. AWS отвечает за правила проведения экзамена, оценку результатов и выдачу сертификата.</p>
<p>2. Flexwelder отвечает за организацию программы в пределах своей компетенции, в частности за вопросы обучения, логистики и администрирования.</p>
<p>3. Участие в программе не гарантирует:</p>
<ul>
<li>a. допуска к экзамену,</li>
<li>b. сдачи экзамена,</li>
<li>c. получения сертификата AWS.</li>
</ul>
<p>4. Результат экзамена зависит от подготовки Участника и выполнения требований AWS.</p>`,
  },
  {
    heading: "§8. Организационные изменения",
    html: `<p>1. Организатор оставляет за собой право изменить дату, место, расписание или форму проведения программы по организационным, техническим или не зависящим от Организатора причинам, включая решения AWS.</p>
<p>2. В случае отмены программы Организатором Участник имеет право на участие в другую дату или на возврат 100% уплаченной суммы.</p>
<p>3. Ответственность Организатора ограничивается возвратом стоимости программы. Организатор не несёт ответственности за косвенные расходы, понесённые Участником.</p>`,
  },
  {
    heading: "§9. Право на отказ от договора",
    html: `<p>1. Потребитель и привилегированный предприниматель имеют право отказаться от договора, заключённого дистанционно, в течение 14 дней со дня его заключения, за исключением случаев, когда оказание услуги началось с их явного согласия до истечения указанного срока.</p>
<p>2. Если Участник потребует начала оказания услуги до истечения срока для отказа, применяются общеобязательные нормы права в отношении услуг, начатых до истечения срока для отказа.</p>
<p>3. Заявление об отказе следует направить на адрес <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> или по адресу местонахождения Организатора.</p>`,
  },
  {
    heading: "§10. Рекламации",
    html: `<p>1. Рекламации, касающиеся организации программы, следует направлять на адрес <a href="mailto:aws@flexwelder.com">aws@flexwelder.com</a> в течение 14 рабочих дней со дня завершения программы или дня, на который программа была запланирована.</p>
<p>2. Организатор рассмотрит рекламацию в течение 14 дней со дня её получения, а в более сложных случаях — не позднее чем в течение 30 дней.</p>
<p>3. Рекламация не может касаться результата экзамена или сертификационных решений AWS.</p>`,
  },
  {
    heading: "§11. Заключительные положения",
    html: `<p>1. В вопросах, не урегулированных настоящими Условиями, применяются Условия оказания обучающих, экзаменационных и образовательных услуг Flexwelder Hub Sp. z o.o. и нормы польского законодательства.</p>
<p>2. Настоящие Условия вступают в силу с даты, указанной в их заголовке.</p>`,
  },
];

export const cwiContent: ContentMap = { pl, en, de, fr, es, it, nl, uk, ru };
