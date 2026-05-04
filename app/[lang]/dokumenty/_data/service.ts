import type { ContentMap } from "./types";

const pl = [
  {
    heading: "1. Definicje",
    html: `<ul>
<li><strong>Usługodawca</strong> — FlexWelder Hub Sp. z o.o. z siedzibą przy ul. Bojkowska 35A, 44-100 Gliwice.</li>
<li><strong>Serwis</strong> — strona <a href="https://flexwelder.com">https://flexwelder.com</a> umożliwiająca zarządzanie kontami.</li>
<li><strong>Aplikacja</strong> — FlexWelder Passport.</li>
<li><strong>Użytkownik</strong> — Spawacz, Agencja pracy, Pracodawca lub Instytucja certyfikująca.</li>
</ul>`,
  },
  {
    heading: "2. Zakres i zasady świadczenia usług",
    html: `<p>Platforma oferuje funkcjonalności dostosowane do typu konta:</p>
<ul>
<li>spawacze prowadzą swoje paszporty spawacza i uzupełniają dane zawodowe,</li>
<li>agencje pracy zarządzają spawaczami i komunikują się z pracodawcami,</li>
<li>pracodawcy przeglądają profile kandydatów,</li>
<li>instytucje certyfikujące mają dostęp do historii certyfikacyjnej spawaczy.</li>
</ul>
<p>Wybrane konta mogą wymagać weryfikacji tożsamości.</p>`,
  },
  {
    heading: "3. Zawarcie i rozwiązanie umowy",
    html: `<p>Umowa powstaje przez dokonanie rejestracji w Serwisie i zaakceptowanie niniejszego Regulaminu.</p>
<p><strong>Okres umowy:</strong></p>
<ul>
<li>usługi płatne — określony czas (np. 12 miesięcy),</li>
<li>usługi bezpłatne — na czas nieoznaczony.</li>
</ul>
<p>Użytkownik może wypowiedzieć umowę pisemnie lub na adres <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>
<p>Usługodawca może rozwiązać umowę z 30-dniowym okresem wypowiedzenia bez podania przyczyny lub natychmiastowo przy naruszeniu regulaminu.</p>
<p>Brak opłaty skutkuje blokowaniem dostępu, a po upływie 3 miesięcy od blokady — trwałym usunięciem konta wraz z danymi.</p>`,
  },
  {
    heading: "4. Opłaty i faktury",
    html: `<ul>
<li>korzystanie z serwisu może być odpłatne zgodnie z Cennikiem,</li>
<li>opłata wnoszona „z góry” za całą umowę, brak zwrotu przy wcześniejszym rozwiązaniu,</li>
<li>faktury VAT wystawiane domyślnie elektronicznie,</li>
<li>użytkownik wyraża zgodę na faktury elektroniczne.</li>
</ul>`,
  },
  {
    heading: "5. Prawa autorskie i ochrona własności",
    html: `<p>Wszelkie prawa do serwisu, kodu, bazy danych i materiałów należą wyłącznie Usługodawcy lub jego licencjodawcom.</p>
<p>Zabrania się kopiowania, rozpowszechniania, modyfikowania lub odtwarzania kodu źródłowego.</p>
<p>Użytkownik uzyskuje wyłącznie prawo tymczasowego korzystania. Naruszenia mogą skutkować natychmiastowym rozwiązaniem umowy z winy użytkownika i powiadomieniem organów ścigania.</p>`,
  },
  {
    heading: "6. Dane osobowe i RODO",
    html: `<p>Przetwarzanie danych reguluje Polityka Prywatności dostępna na stronie <a href="/pl/dokumenty/polityka-prywatnosci">/dokumenty/polityka-prywatnosci</a>.</p>
<p><strong>Przetwarzane dane:</strong></p>
<ul>
<li>dane identyfikacyjne (imię, nazwisko, PESEL),</li>
<li>dane kontaktowe (e-mail, telefon),</li>
<li>dane zawodowe (kwalifikacje, certyfikaty),</li>
<li>dane techniczne (IP, logi).</li>
</ul>
<p>Dane mogą być przekazywane do państw trzecich (np. USA, Indie) przy użyciu standardowych klauzul umownych.</p>
<p>Spawacz jest administratorem swoich danych w zakresie dobrowolnego udostępnienia. Agencje i pracodawcy muszą przetwarzać dane zgodnie z obowiązującymi przepisami o ochronie danych.</p>`,
  },
  {
    heading: "7. Obowiązki użytkownika",
    html: `<p>Użytkownik zobowiązuje się do korzystania z serwisu zgodnie z obowiązującymi przepisami prawa, regulaminem oraz dobrymi obyczajami.</p>
<p><strong>Zabrania się:</strong></p>
<ul>
<li>podszywania się pod inne osoby,</li>
<li>udostępniania konta osobom trzecim,</li>
<li>wprowadzania treści bezprawnych lub obraźliwych,</li>
<li>masowego pozyskiwania danych bez zgody.</li>
</ul>
<p>Spawacze muszą utrzymywać aktualność danych w swoim profilu.</p>
<p>Agencje i pracodawcy zobowiązani są do przetwarzania danych legalnie, bez dostarczania danych pozbawionych wymaganych zgód.</p>`,
  },
  {
    heading: "8. Reklamacje",
    html: `<p>Reklamacje składane są na adres <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> lub pisemnie na adres siedziby.</p>
<p>Reklamacja powinna zawierać dane kontaktowe, opis problemu, datę zdarzenia i żądanie.</p>
<p>Usługodawca rozpatrzy reklamację w terminie 14 dni roboczych od daty jej otrzymania.</p>
<p>Przy braku formalności może zostać przesłane wezwanie do uzupełnienia w terminie 7 dni.</p>`,
  },
  {
    heading: "9. Zmiana regulaminu",
    html: `<p>Usługodawca może zmienić regulamin w przypadku konieczności dostosowania zapisów do obowiązujących przepisów prawa lub zmian funkcjonalnych.</p>
<p>Użytkownicy zostaną poinformowani drogą elektroniczną co najmniej 7 dni przed wejściem zmian w życie.</p>
<p>Brak sprzeciwu w terminie 7 dni oznacza akceptację zmian.</p>`,
  },
  {
    heading: "10. Postanowienia końcowe",
    html: `<p>Sprawy nieuregulowane podlegają prawu polskiemu (ustawa o świadczeniu usług drogą elektroniczną, Kodeks cywilny, RODO).</p>
<p>Spory rozstrzygane są przez sąd powszechny właściwy miejscowo dla siedziby Usługodawcy.</p>
<p>Regulamin wchodzi w życie z chwilą publikacji w serwisie <a href="https://flexwelder.com">flexwelder.com</a>.</p>`,
  },
];

const en = [
  {
    heading: "1. Definitions",
    html: `<ul>
<li><strong>Service Provider</strong> — FlexWelder Hub Sp. z o.o., registered office at ul. Bojkowska 35A, 44-100 Gliwice, Poland.</li>
<li><strong>Service</strong> — the website <a href="https://flexwelder.com">https://flexwelder.com</a> enabling account management.</li>
<li><strong>Application</strong> — FlexWelder Passport.</li>
<li><strong>User</strong> — Welder, Recruitment Agency, Employer or Certifying Body.</li>
</ul>`,
  },
  {
    heading: "2. Scope and rules of service provision",
    html: `<p>The platform offers features tailored to the account type:</p>
<ul>
<li>welders maintain their welder passports and update professional data,</li>
<li>recruitment agencies manage welders and communicate with employers,</li>
<li>employers browse candidate profiles,</li>
<li>certifying bodies have access to welders' certification history.</li>
</ul>
<p>Selected accounts may require identity verification.</p>`,
  },
  {
    heading: "3. Conclusion and termination of the agreement",
    html: `<p>The agreement is concluded by registering in the Service and accepting these Terms.</p>
<p><strong>Agreement term:</strong></p>
<ul>
<li>paid services — fixed term (e.g. 12 months),</li>
<li>free services — indefinite term.</li>
</ul>
<p>The User may terminate the agreement in writing or by e-mail to <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>
<p>The Service Provider may terminate the agreement with a 30-day notice without giving a reason, or immediately in the event of a breach of these Terms.</p>
<p>Failure to pay results in access being blocked, and after 3 months from the block — permanent deletion of the account along with the data.</p>`,
  },
  {
    heading: "4. Fees and invoices",
    html: `<ul>
<li>use of the service may be paid in accordance with the Price List,</li>
<li>the fee is paid "in advance" for the entire agreement; no refund is given on early termination,</li>
<li>VAT invoices are issued electronically by default,</li>
<li>the User consents to electronic invoices.</li>
</ul>`,
  },
  {
    heading: "5. Copyright and ownership protection",
    html: `<p>All rights to the service, code, database and materials belong exclusively to the Service Provider or its licensors.</p>
<p>Copying, distributing, modifying or reverse-engineering the source code is prohibited.</p>
<p>The User obtains only a temporary right to use. Violations may result in immediate termination of the agreement at the User's fault and notification of law enforcement authorities.</p>`,
  },
  {
    heading: "6. Personal data and GDPR",
    html: `<p>Data processing is governed by the Privacy Policy available at <a href="/en/documents/privacy-policy">/documents/privacy-policy</a>.</p>
<p><strong>Processed data:</strong></p>
<ul>
<li>identification data (first name, last name, national ID),</li>
<li>contact details (e-mail, phone),</li>
<li>professional data (qualifications, certificates),</li>
<li>technical data (IP, logs).</li>
</ul>
<p>Data may be transferred to third countries (e.g. USA, India) using standard contractual clauses.</p>
<p>The Welder is the controller of their data within the scope of voluntary disclosure. Agencies and employers must process data in accordance with applicable data protection regulations.</p>`,
  },
  {
    heading: "7. User obligations",
    html: `<p>The User undertakes to use the service in accordance with applicable law, these Terms and good practice.</p>
<p><strong>It is prohibited to:</strong></p>
<ul>
<li>impersonate other persons,</li>
<li>share an account with third parties,</li>
<li>introduce unlawful or offensive content,</li>
<li>mass-collect data without consent.</li>
</ul>
<p>Welders must keep their profile data up to date.</p>
<p>Agencies and employers are obliged to process data lawfully, without supplying data that lacks the required consents.</p>`,
  },
  {
    heading: "8. Complaints",
    html: `<p>Complaints are submitted to <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> or in writing to the registered office address.</p>
<p>The complaint should contain contact details, a description of the problem, date of the event and the request.</p>
<p>The Service Provider will consider the complaint within 14 business days of its receipt.</p>
<p>In the absence of formalities, a request for completion may be sent within 7 days.</p>`,
  },
  {
    heading: "9. Amendments to the Terms",
    html: `<p>The Service Provider may amend the Terms in cases such as the need to align them with applicable law or functional changes.</p>
<p>Users will be notified electronically at least 7 days before the changes take effect.</p>
<p>The absence of objection within 7 days is deemed acceptance of the changes.</p>`,
  },
  {
    heading: "10. Final provisions",
    html: `<p>Matters not regulated are subject to Polish law (Act on Provision of Electronic Services, Civil Code, GDPR).</p>
<p>Disputes are resolved by the common court with jurisdiction over the Service Provider's registered office.</p>
<p>These Terms enter into force upon publication on <a href="https://flexwelder.com">flexwelder.com</a>.</p>`,
  },
];

const de = [
  { heading: "1. Definitionen", html: `<ul>
<li><strong>Dienstleister</strong> — FlexWelder Hub Sp. z o.o. mit Sitz in ul. Bojkowska 35A, 44-100 Gliwice, Polen.</li>
<li><strong>Service</strong> — die Website <a href="https://flexwelder.com">https://flexwelder.com</a> zur Kontoverwaltung.</li>
<li><strong>Anwendung</strong> — FlexWelder Passport.</li>
<li><strong>Nutzer</strong> — Schweißer, Personalvermittlung, Arbeitgeber oder Zertifizierungsstelle.</li>
</ul>` },
  { heading: "2. Umfang und Regeln der Leistungserbringung", html: `<p>Die Plattform bietet Funktionen je nach Kontotyp:</p>
<ul>
<li>Schweißer führen ihre Schweißerpässe und ergänzen berufliche Daten,</li>
<li>Personalvermittlungen verwalten Schweißer und kommunizieren mit Arbeitgebern,</li>
<li>Arbeitgeber durchsuchen Bewerberprofile,</li>
<li>Zertifizierungsstellen haben Zugriff auf den Zertifizierungsverlauf der Schweißer.</li>
</ul>
<p>Ausgewählte Konten können eine Identitätsprüfung erfordern.</p>` },
  { heading: "3. Vertragsabschluss und -beendigung", html: `<p>Der Vertrag entsteht durch die Registrierung im Service und die Annahme dieser Bedingungen.</p>
<p><strong>Vertragsdauer:</strong></p>
<ul><li>kostenpflichtige Dienste — bestimmte Laufzeit (z. B. 12 Monate),</li><li>kostenlose Dienste — auf unbestimmte Zeit.</li></ul>
<p>Der Nutzer kann den Vertrag schriftlich oder per E-Mail an <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> kündigen.</p>
<p>Der Dienstleister kann den Vertrag mit einer Frist von 30 Tagen ohne Angabe von Gründen oder bei Verstoß gegen die Bedingungen sofort kündigen.</p>
<p>Bei ausbleibender Zahlung wird der Zugang gesperrt; nach 3 Monaten Sperre wird das Konto samt Daten endgültig gelöscht.</p>` },
  { heading: "4. Gebühren und Rechnungen", html: `<ul>
<li>die Nutzung kann gemäß der Preisliste kostenpflichtig sein,</li>
<li>die Gebühr wird im Voraus für die gesamte Vertragslaufzeit gezahlt; bei vorzeitiger Beendigung erfolgt keine Rückerstattung,</li>
<li>Mehrwertsteuerrechnungen werden standardmäßig elektronisch ausgestellt,</li>
<li>der Nutzer stimmt elektronischen Rechnungen zu.</li>
</ul>` },
  { heading: "5. Urheberrechte und Eigentumsschutz", html: `<p>Alle Rechte am Service, am Code, an der Datenbank und an den Materialien stehen ausschließlich dem Dienstleister oder seinen Lizenzgebern zu.</p>
<p>Das Kopieren, Verteilen, Modifizieren oder Reverse-Engineering des Quellcodes ist untersagt.</p>
<p>Der Nutzer erhält lediglich ein vorübergehendes Nutzungsrecht. Verstöße können zur sofortigen Vertragskündigung aus Verschulden des Nutzers und zur Benachrichtigung der Strafverfolgungsbehörden führen.</p>` },
  { heading: "6. Personenbezogene Daten und DSGVO", html: `<p>Die Datenverarbeitung wird durch die Datenschutzerklärung unter <a href="/de/dokumente/datenschutzerklaerung">/dokumente/datenschutzerklaerung</a> geregelt.</p>
<p><strong>Verarbeitete Daten:</strong></p>
<ul><li>Identifikationsdaten (Vorname, Nachname, nationale Kennnummer),</li><li>Kontaktdaten (E-Mail, Telefon),</li><li>berufliche Daten (Qualifikationen, Zertifikate),</li><li>technische Daten (IP, Logs).</li></ul>
<p>Daten können in Drittländer (z. B. USA, Indien) unter Verwendung von Standardvertragsklauseln übermittelt werden.</p>
<p>Der Schweißer ist Verantwortlicher seiner Daten im Rahmen der freiwilligen Weitergabe. Personalvermittlungen und Arbeitgeber müssen Daten gemäß den geltenden Datenschutzbestimmungen verarbeiten.</p>` },
  { heading: "7. Pflichten des Nutzers", html: `<p>Der Nutzer verpflichtet sich, den Service im Einklang mit geltendem Recht, diesen Bedingungen und guten Sitten zu nutzen.</p>
<p><strong>Untersagt sind:</strong></p>
<ul><li>Identitätsdiebstahl,</li><li>Weitergabe des Kontos an Dritte,</li><li>Einbringen rechtswidriger oder beleidigender Inhalte,</li><li>massenhafte Datenerhebung ohne Zustimmung.</li></ul>
<p>Schweißer müssen ihre Profildaten aktuell halten.</p>
<p>Personalvermittlungen und Arbeitgeber müssen Daten rechtmäßig verarbeiten und keine Daten ohne erforderliche Einwilligungen liefern.</p>` },
  { heading: "8. Reklamationen", html: `<p>Reklamationen werden an <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> oder schriftlich an den Geschäftssitz gerichtet.</p>
<p>Die Reklamation sollte Kontaktdaten, Problembeschreibung, Datum des Vorfalls und das Begehren enthalten.</p>
<p>Der Dienstleister bearbeitet die Reklamation innerhalb von 14 Werktagen ab Eingang.</p>
<p>Bei fehlenden Formalien kann eine Aufforderung zur Ergänzung innerhalb von 7 Tagen erfolgen.</p>` },
  { heading: "9. Änderung der Bedingungen", html: `<p>Der Dienstleister kann die Bedingungen ändern, wenn dies zur Anpassung an geltendes Recht oder bei funktionalen Änderungen erforderlich ist.</p>
<p>Die Nutzer werden mindestens 7 Tage vor Inkrafttreten elektronisch informiert.</p>
<p>Ein fehlender Widerspruch innerhalb von 7 Tagen gilt als Annahme der Änderungen.</p>` },
  { heading: "10. Schlussbestimmungen", html: `<p>Nicht geregelte Fragen unterliegen polnischem Recht (Gesetz über elektronische Dienstleistungen, Zivilgesetzbuch, DSGVO).</p>
<p>Streitigkeiten werden vom für den Sitz des Dienstleisters örtlich zuständigen ordentlichen Gericht entschieden.</p>
<p>Diese Bedingungen treten mit der Veröffentlichung auf <a href="https://flexwelder.com">flexwelder.com</a> in Kraft.</p>` },
];

const fr = [
  { heading: "1. Définitions", html: `<ul>
<li><strong>Prestataire</strong> — FlexWelder Hub Sp. z o.o., dont le siège est ul. Bojkowska 35A, 44-100 Gliwice, Pologne.</li>
<li><strong>Service</strong> — le site <a href="https://flexwelder.com">https://flexwelder.com</a> permettant la gestion des comptes.</li>
<li><strong>Application</strong> — FlexWelder Passport.</li>
<li><strong>Utilisateur</strong> — Soudeur, Agence de recrutement, Employeur ou Organisme de certification.</li>
</ul>` },
  { heading: "2. Champ et règles de la prestation", html: `<p>La plateforme propose des fonctionnalités adaptées au type de compte :</p>
<ul><li>les soudeurs tiennent leur passeport de soudeur et complètent leurs données professionnelles,</li><li>les agences gèrent les soudeurs et communiquent avec les employeurs,</li><li>les employeurs consultent les profils de candidats,</li><li>les organismes de certification ont accès à l’historique de certification des soudeurs.</li></ul>
<p>Certains comptes peuvent nécessiter une vérification d’identité.</p>` },
  { heading: "3. Conclusion et résiliation du contrat", html: `<p>Le contrat est conclu par l’inscription au Service et l’acceptation des présentes Conditions.</p>
<p><strong>Durée du contrat :</strong></p>
<ul><li>services payants — durée déterminée (par ex. 12 mois),</li><li>services gratuits — durée indéterminée.</li></ul>
<p>L’Utilisateur peut résilier par écrit ou par e-mail à <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>
<p>Le Prestataire peut résilier avec un préavis de 30 jours sans motif, ou immédiatement en cas de violation des Conditions.</p>
<p>Le défaut de paiement entraîne le blocage de l’accès ; après 3 mois de blocage, le compte et les données sont définitivement supprimés.</p>` },
  { heading: "4. Frais et factures", html: `<ul>
<li>l’utilisation peut être payante selon la Grille tarifaire,</li>
<li>les frais sont payés « d’avance » pour toute la durée du contrat ; pas de remboursement en cas de résiliation anticipée,</li>
<li>les factures TVA sont émises par défaut sous forme électronique,</li>
<li>l’Utilisateur consent aux factures électroniques.</li>
</ul>` },
  { heading: "5. Propriété intellectuelle", html: `<p>Tous les droits sur le service, le code, la base de données et les contenus appartiennent exclusivement au Prestataire ou à ses concédants.</p>
<p>Toute copie, distribution, modification ou rétro-ingénierie du code source est interdite.</p>
<p>L’Utilisateur n’obtient qu’un droit d’usage temporaire. Les violations peuvent entraîner la résiliation immédiate du contrat aux torts de l’Utilisateur et la notification aux autorités compétentes.</p>` },
  { heading: "6. Données personnelles et RGPD", html: `<p>Le traitement des données est régi par la Politique de confidentialité disponible à l’adresse <a href="/fr/documents/politique-de-confidentialite">/documents/politique-de-confidentialite</a>.</p>
<p><strong>Données traitées :</strong></p>
<ul><li>données d’identification (prénom, nom, numéro national),</li><li>coordonnées (e-mail, téléphone),</li><li>données professionnelles (qualifications, certificats),</li><li>données techniques (IP, logs).</li></ul>
<p>Les données peuvent être transférées vers des pays tiers (par ex. USA, Inde) au moyen de clauses contractuelles types.</p>
<p>Le Soudeur est responsable de ses données dans la mesure de leur communication volontaire. Les agences et employeurs doivent traiter les données conformément à la réglementation applicable.</p>` },
  { heading: "7. Obligations de l’utilisateur", html: `<p>L’Utilisateur s’engage à utiliser le service conformément à la loi, aux présentes Conditions et aux bonnes pratiques.</p>
<p><strong>Sont interdits :</strong></p>
<ul><li>l’usurpation d’identité,</li><li>le partage du compte avec des tiers,</li><li>l’introduction de contenus illégaux ou offensants,</li><li>la collecte massive de données sans consentement.</li></ul>
<p>Les soudeurs doivent maintenir leurs données de profil à jour.</p>
<p>Les agences et employeurs doivent traiter les données légalement, sans fournir de données dépourvues des consentements requis.</p>` },
  { heading: "8. Réclamations", html: `<p>Les réclamations sont adressées à <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> ou par écrit au siège social.</p>
<p>La réclamation doit contenir les coordonnées, la description du problème, la date de l’événement et la demande.</p>
<p>Le Prestataire traite la réclamation dans un délai de 14 jours ouvrés à compter de sa réception.</p>
<p>En cas d’éléments manquants, une demande de complément peut être envoyée dans un délai de 7 jours.</p>` },
  { heading: "9. Modification des Conditions", html: `<p>Le Prestataire peut modifier les Conditions en cas de nécessité d’adaptation à la loi applicable ou de changements fonctionnels.</p>
<p>Les Utilisateurs sont informés par voie électronique au moins 7 jours avant la prise d’effet.</p>
<p>L’absence d’opposition dans un délai de 7 jours vaut acceptation des modifications.</p>` },
  { heading: "10. Dispositions finales", html: `<p>Les questions non régies relèvent du droit polonais (loi sur la prestation de services électroniques, Code civil, RGPD).</p>
<p>Les litiges sont tranchés par la juridiction de droit commun territorialement compétente pour le siège du Prestataire.</p>
<p>Les présentes Conditions entrent en vigueur dès leur publication sur <a href="https://flexwelder.com">flexwelder.com</a>.</p>` },
];

const es = [
  { heading: "1. Definiciones", html: `<ul>
<li><strong>Prestador</strong> — FlexWelder Hub Sp. z o.o., con domicilio en ul. Bojkowska 35A, 44-100 Gliwice, Polonia.</li>
<li><strong>Servicio</strong> — el sitio web <a href="https://flexwelder.com">https://flexwelder.com</a> que permite la gestión de cuentas.</li>
<li><strong>Aplicación</strong> — FlexWelder Passport.</li>
<li><strong>Usuario</strong> — Soldador, Agencia de empleo, Empleador u Organismo de certificación.</li>
</ul>` },
  { heading: "2. Ámbito y reglas de la prestación", html: `<p>La plataforma ofrece funcionalidades según el tipo de cuenta:</p>
<ul><li>los soldadores mantienen sus pasaportes de soldador y completan datos profesionales,</li><li>las agencias gestionan soldadores y se comunican con empleadores,</li><li>los empleadores revisan perfiles de candidatos,</li><li>los organismos de certificación acceden al historial de certificación de los soldadores.</li></ul>
<p>Algunas cuentas pueden requerir verificación de identidad.</p>` },
  { heading: "3. Celebración y resolución del contrato", html: `<p>El contrato se celebra mediante el registro en el Servicio y la aceptación de estas Condiciones.</p>
<p><strong>Duración del contrato:</strong></p>
<ul><li>servicios de pago — plazo determinado (p. ej. 12 meses),</li><li>servicios gratuitos — plazo indefinido.</li></ul>
<p>El Usuario puede resolver el contrato por escrito o por e-mail a <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>
<p>El Prestador puede resolver con un preaviso de 30 días sin causa, o inmediatamente en caso de incumplimiento.</p>
<p>La falta de pago bloquea el acceso; tras 3 meses de bloqueo, la cuenta y los datos se eliminan definitivamente.</p>` },
  { heading: "4. Tarifas y facturas", html: `<ul>
<li>el uso del servicio puede ser de pago según la Lista de precios,</li>
<li>el pago se efectúa «por adelantado» por toda la vigencia del contrato; no hay reembolso por resolución anticipada,</li>
<li>las facturas IVA se emiten electrónicamente por defecto,</li>
<li>el Usuario consiente la facturación electrónica.</li>
</ul>` },
  { heading: "5. Derechos de autor y protección de la propiedad", html: `<p>Todos los derechos sobre el servicio, el código, la base de datos y los materiales pertenecen exclusivamente al Prestador o a sus licenciantes.</p>
<p>Queda prohibido copiar, distribuir, modificar o realizar ingeniería inversa del código fuente.</p>
<p>El Usuario obtiene únicamente un derecho temporal de uso. Las infracciones pueden conllevar la resolución inmediata del contrato por culpa del Usuario y la notificación a las autoridades.</p>` },
  { heading: "6. Datos personales y RGPD", html: `<p>El tratamiento de datos se rige por la Política de privacidad disponible en <a href="/es/documentos/politica-de-privacidad">/documentos/politica-de-privacidad</a>.</p>
<p><strong>Datos tratados:</strong></p>
<ul><li>datos de identificación (nombre, apellidos, DNI/NIE),</li><li>contacto (e-mail, teléfono),</li><li>datos profesionales (cualificaciones, certificados),</li><li>datos técnicos (IP, logs).</li></ul>
<p>Los datos pueden transferirse a terceros países (p. ej. EE. UU., India) mediante cláusulas contractuales tipo.</p>
<p>El Soldador es responsable de sus datos en la medida en que los comparte voluntariamente. Las agencias y empleadores deben tratar los datos conforme a la normativa aplicable.</p>` },
  { heading: "7. Obligaciones del usuario", html: `<p>El Usuario se compromete a utilizar el servicio conforme a la ley aplicable, a estas Condiciones y a las buenas prácticas.</p>
<p><strong>Queda prohibido:</strong></p>
<ul><li>suplantar la identidad de otros,</li><li>compartir la cuenta con terceros,</li><li>introducir contenido ilícito u ofensivo,</li><li>recoger datos masivamente sin consentimiento.</li></ul>
<p>Los soldadores deben mantener actualizados sus datos de perfil.</p>
<p>Las agencias y empleadores deben tratar los datos legalmente, sin aportar datos sin los consentimientos necesarios.</p>` },
  { heading: "8. Reclamaciones", html: `<p>Las reclamaciones se presentan en <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> o por escrito al domicilio social.</p>
<p>La reclamación debe contener datos de contacto, descripción del problema, fecha del evento y la petición.</p>
<p>El Prestador resolverá la reclamación en un plazo de 14 días hábiles desde su recepción.</p>
<p>En caso de carecer de formalidades, podrá enviarse un requerimiento de subsanación en 7 días.</p>` },
  { heading: "9. Modificación de las Condiciones", html: `<p>El Prestador puede modificar las Condiciones cuando sea necesario adaptarlas a la ley aplicable o por cambios funcionales.</p>
<p>Los Usuarios serán informados por vía electrónica al menos con 7 días de antelación.</p>
<p>La ausencia de objeción en 7 días se considera aceptación de las modificaciones.</p>` },
  { heading: "10. Disposiciones finales", html: `<p>Las cuestiones no reguladas se rigen por el derecho polaco (Ley de prestación de servicios electrónicos, Código Civil, RGPD).</p>
<p>Los litigios se resolverán ante el tribunal ordinario competente por razón del domicilio del Prestador.</p>
<p>Estas Condiciones entran en vigor con su publicación en <a href="https://flexwelder.com">flexwelder.com</a>.</p>` },
];

const it = [
  { heading: "1. Definizioni", html: `<ul>
<li><strong>Fornitore</strong> — FlexWelder Hub Sp. z o.o., con sede in ul. Bojkowska 35A, 44-100 Gliwice, Polonia.</li>
<li><strong>Servizio</strong> — il sito <a href="https://flexwelder.com">https://flexwelder.com</a> che consente la gestione degli account.</li>
<li><strong>Applicazione</strong> — FlexWelder Passport.</li>
<li><strong>Utente</strong> — Saldatore, Agenzia per il lavoro, Datore di lavoro o Ente di certificazione.</li>
</ul>` },
  { heading: "2. Ambito e regole di prestazione", html: `<p>La piattaforma offre funzionalità in base al tipo di account:</p>
<ul><li>i saldatori gestiscono il proprio passaporto del saldatore e aggiornano i dati professionali,</li><li>le agenzie gestiscono i saldatori e comunicano con i datori di lavoro,</li><li>i datori di lavoro consultano i profili dei candidati,</li><li>gli enti di certificazione accedono allo storico certificativo dei saldatori.</li></ul>
<p>Alcuni account possono richiedere la verifica dell’identità.</p>` },
  { heading: "3. Conclusione e risoluzione del contratto", html: `<p>Il contratto si conclude con la registrazione al Servizio e l’accettazione dei presenti Termini.</p>
<p><strong>Durata del contratto:</strong></p>
<ul><li>servizi a pagamento — durata determinata (es. 12 mesi),</li><li>servizi gratuiti — durata indeterminata.</li></ul>
<p>L’Utente può recedere per iscritto o via e-mail a <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>
<p>Il Fornitore può risolvere con preavviso di 30 giorni senza causa, o immediatamente in caso di violazione dei Termini.</p>
<p>Il mancato pagamento comporta il blocco dell’accesso; dopo 3 mesi di blocco, l’account e i dati vengono eliminati definitivamente.</p>` },
  { heading: "4. Tariffe e fatture", html: `<ul>
<li>l’uso può essere a pagamento secondo il Listino,</li>
<li>il pagamento è anticipato per l’intera durata del contratto; nessun rimborso in caso di risoluzione anticipata,</li>
<li>le fatture con IVA sono emesse di default in formato elettronico,</li>
<li>l’Utente acconsente alla fatturazione elettronica.</li>
</ul>` },
  { heading: "5. Diritti d’autore e tutela della proprietà", html: `<p>Tutti i diritti sul servizio, sul codice, sul database e sui materiali appartengono esclusivamente al Fornitore o ai suoi licenzianti.</p>
<p>È vietato copiare, distribuire, modificare o effettuare il reverse engineering del codice sorgente.</p>
<p>L’Utente ottiene solo un diritto d’uso temporaneo. Le violazioni possono comportare la risoluzione immediata del contratto per colpa dell’Utente e la segnalazione alle autorità.</p>` },
  { heading: "6. Dati personali e GDPR", html: `<p>Il trattamento dei dati è disciplinato dalla Privacy Policy disponibile su <a href="/it/documenti/informativa-privacy">/documenti/informativa-privacy</a>.</p>
<p><strong>Dati trattati:</strong></p>
<ul><li>dati identificativi (nome, cognome, codice fiscale),</li><li>recapiti (e-mail, telefono),</li><li>dati professionali (qualifiche, certificati),</li><li>dati tecnici (IP, log).</li></ul>
<p>I dati possono essere trasferiti a paesi terzi (es. USA, India) mediante clausole contrattuali tipo.</p>
<p>Il Saldatore è titolare dei propri dati nei limiti della loro condivisione volontaria. Le agenzie e i datori di lavoro devono trattare i dati nel rispetto della normativa applicabile.</p>` },
  { heading: "7. Obblighi dell’utente", html: `<p>L’Utente si impegna a utilizzare il servizio nel rispetto della legge applicabile, dei presenti Termini e delle buone prassi.</p>
<p><strong>È vietato:</strong></p>
<ul><li>impersonare altre persone,</li><li>condividere l’account con terzi,</li><li>inserire contenuti illeciti o offensivi,</li><li>raccogliere dati in massa senza consenso.</li></ul>
<p>I saldatori devono mantenere aggiornati i dati del proprio profilo.</p>
<p>Le agenzie e i datori di lavoro sono tenuti a trattare i dati legalmente, senza fornire dati privi dei consensi richiesti.</p>` },
  { heading: "8. Reclami", html: `<p>I reclami vanno inviati a <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> o per iscritto presso la sede legale.</p>
<p>Il reclamo deve contenere i recapiti, la descrizione del problema, la data dell’evento e la richiesta.</p>
<p>Il Fornitore esamina il reclamo entro 14 giorni lavorativi dalla ricezione.</p>
<p>In caso di assenza di formalità, può essere inviata una richiesta di integrazione entro 7 giorni.</p>` },
  { heading: "9. Modifica dei Termini", html: `<p>Il Fornitore può modificare i Termini se necessario per adeguarli alla legge applicabile o per modifiche funzionali.</p>
<p>Gli Utenti sono informati per via elettronica almeno 7 giorni prima dell’entrata in vigore.</p>
<p>L’assenza di opposizione entro 7 giorni equivale all’accettazione delle modifiche.</p>` },
  { heading: "10. Disposizioni finali", html: `<p>Le materie non disciplinate sono soggette al diritto polacco (legge sui servizi elettronici, Codice civile, GDPR).</p>
<p>Le controversie sono decise dal tribunale ordinario competente per la sede del Fornitore.</p>
<p>I presenti Termini entrano in vigore con la pubblicazione su <a href="https://flexwelder.com">flexwelder.com</a>.</p>` },
];

const nl = [
  { heading: "1. Definities", html: `<ul>
<li><strong>Dienstverlener</strong> — FlexWelder Hub Sp. z o.o., gevestigd te ul. Bojkowska 35A, 44-100 Gliwice, Polen.</li>
<li><strong>Service</strong> — de website <a href="https://flexwelder.com">https://flexwelder.com</a> waarmee accounts worden beheerd.</li>
<li><strong>Applicatie</strong> — FlexWelder Passport.</li>
<li><strong>Gebruiker</strong> — Lasser, Uitzendbureau, Werkgever of Certificerende instantie.</li>
</ul>` },
  { heading: "2. Reikwijdte en regels van de dienstverlening", html: `<p>Het platform biedt functies afgestemd op het type account:</p>
<ul><li>lassers beheren hun lasserspaspoort en vullen professionele gegevens aan,</li><li>uitzendbureaus beheren lassers en communiceren met werkgevers,</li><li>werkgevers bekijken kandidaatprofielen,</li><li>certificerende instanties hebben toegang tot de certificeringsgeschiedenis van lassers.</li></ul>
<p>Sommige accounts kunnen identiteitsverificatie vereisen.</p>` },
  { heading: "3. Aangaan en beëindigen van de overeenkomst", html: `<p>De overeenkomst komt tot stand door registratie in de Service en aanvaarding van deze Voorwaarden.</p>
<p><strong>Looptijd van de overeenkomst:</strong></p>
<ul><li>betaalde diensten — bepaalde tijd (bijv. 12 maanden),</li><li>gratis diensten — onbepaalde tijd.</li></ul>
<p>De Gebruiker kan opzeggen schriftelijk of per e-mail aan <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>
<p>De Dienstverlener kan opzeggen met een opzegtermijn van 30 dagen zonder reden, of onmiddellijk bij een schending van de Voorwaarden.</p>
<p>Bij niet-betaling wordt de toegang geblokkeerd; na 3 maanden wordt het account met de gegevens definitief verwijderd.</p>` },
  { heading: "4. Vergoedingen en facturen", html: `<ul>
<li>het gebruik kan betaald zijn volgens de Prijslijst,</li>
<li>de vergoeding wordt vooraf voor de hele looptijd betaald; geen restitutie bij vroegtijdige beëindiging,</li>
<li>btw-facturen worden standaard elektronisch verstrekt,</li>
<li>de Gebruiker stemt in met elektronische facturen.</li>
</ul>` },
  { heading: "5. Auteursrecht en eigendomsbescherming", html: `<p>Alle rechten op de service, de code, de database en het materiaal behoren uitsluitend toe aan de Dienstverlener of zijn licentiegevers.</p>
<p>Het kopiëren, distribueren, wijzigen of reverse-engineeren van de broncode is verboden.</p>
<p>De Gebruiker verkrijgt slechts een tijdelijk gebruiksrecht. Schendingen kunnen leiden tot directe ontbinding van de overeenkomst en kennisgeving aan de autoriteiten.</p>` },
  { heading: "6. Persoonsgegevens en AVG", html: `<p>De gegevensverwerking wordt geregeld door het Privacybeleid beschikbaar op <a href="/nl/documenten/privacybeleid">/documenten/privacybeleid</a>.</p>
<p><strong>Verwerkte gegevens:</strong></p>
<ul><li>identificatiegegevens (voornaam, achternaam, nationaal ID),</li><li>contactgegevens (e-mail, telefoon),</li><li>professionele gegevens (kwalificaties, certificaten),</li><li>technische gegevens (IP, logs).</li></ul>
<p>Gegevens kunnen worden doorgegeven naar derde landen (bijv. VS, India) op basis van modelcontractbepalingen.</p>
<p>De Lasser is verwerkingsverantwoordelijke van zijn gegevens voor zover deze vrijwillig worden gedeeld. Bureaus en werkgevers moeten de gegevens conform de toepasselijke regelgeving verwerken.</p>` },
  { heading: "7. Verplichtingen van de gebruiker", html: `<p>De Gebruiker verbindt zich tot gebruik van de service in overeenstemming met de toepasselijke wet, deze Voorwaarden en goede praktijken.</p>
<p><strong>Het is verboden:</strong></p>
<ul><li>zich uit te geven voor anderen,</li><li>het account met derden te delen,</li><li>onrechtmatige of beledigende inhoud te plaatsen,</li><li>massaal gegevens te verzamelen zonder toestemming.</li></ul>
<p>Lassers moeten hun profielgegevens actueel houden.</p>
<p>Bureaus en werkgevers zijn verplicht gegevens rechtmatig te verwerken en geen gegevens aan te leveren zonder de vereiste toestemmingen.</p>` },
  { heading: "8. Klachten", html: `<p>Klachten worden ingediend bij <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> of schriftelijk op het adres van de zetel.</p>
<p>De klacht moet contactgegevens, omschrijving van het probleem, datum van het voorval en het verzoek bevatten.</p>
<p>De Dienstverlener behandelt de klacht binnen 14 werkdagen na ontvangst.</p>
<p>Bij ontbrekende formaliteiten kan binnen 7 dagen een verzoek tot aanvulling worden gestuurd.</p>` },
  { heading: "9. Wijziging van de Voorwaarden", html: `<p>De Dienstverlener kan de Voorwaarden wijzigen wanneer nodig om aan de toepasselijke wet aan te passen of bij functionele wijzigingen.</p>
<p>Gebruikers worden ten minste 7 dagen vóór de inwerkingtreding elektronisch geïnformeerd.</p>
<p>Het uitblijven van bezwaar binnen 7 dagen geldt als aanvaarding van de wijzigingen.</p>` },
  { heading: "10. Slotbepalingen", html: `<p>Niet geregelde aangelegenheden vallen onder Pools recht (Wet op elektronische dienstverlening, Burgerlijk Wetboek, AVG).</p>
<p>Geschillen worden beslecht door de gewone rechtbank die territoriaal bevoegd is voor de zetel van de Dienstverlener.</p>
<p>Deze Voorwaarden treden in werking bij publicatie op <a href="https://flexwelder.com">flexwelder.com</a>.</p>` },
];

const uk = [
  { heading: "1. Визначення", html: `<ul>
<li><strong>Постачальник послуг</strong> — FlexWelder Hub Sp. z o.o., юридична адреса: ul. Bojkowska 35A, 44-100 Gliwice, Польща.</li>
<li><strong>Сервіс</strong> — сайт <a href="https://flexwelder.com">https://flexwelder.com</a>, що дозволяє керування обліковими записами.</li>
<li><strong>Застосунок</strong> — FlexWelder Passport.</li>
<li><strong>Користувач</strong> — Зварник, Кадрова агенція, Роботодавець або Сертифікаційна установа.</li>
</ul>` },
  { heading: "2. Обсяг і правила надання послуг", html: `<p>Платформа надає функції залежно від типу облікового запису:</p>
<ul><li>зварники ведуть свої паспорти зварника та доповнюють професійні дані,</li><li>кадрові агенції керують зварниками та комунікують із роботодавцями,</li><li>роботодавці переглядають профілі кандидатів,</li><li>сертифікаційні установи мають доступ до історії сертифікації зварників.</li></ul>
<p>Окремі облікові записи можуть вимагати перевірки особи.</p>` },
  { heading: "3. Укладення та припинення договору", html: `<p>Договір укладається шляхом реєстрації в Сервісі та прийняття цих Правил.</p>
<p><strong>Строк договору:</strong></p>
<ul><li>платні послуги — визначений строк (наприклад, 12 місяців),</li><li>безоплатні послуги — невизначений строк.</li></ul>
<p>Користувач може розірвати договір у письмовій формі або електронною поштою на адресу <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>
<p>Постачальник послуг може розірвати договір з 30-денним повідомленням без зазначення причини або негайно у разі порушення Правил.</p>
<p>Несплата спричиняє блокування доступу; через 3 місяці блокування обліковий запис разом із даними остаточно видаляється.</p>` },
  { heading: "4. Плата та рахунки", html: `<ul>
<li>користування може бути платним згідно з Прайс-листом,</li>
<li>оплата вноситься «авансом» за весь строк договору; повернення коштів за дострокове припинення не передбачено,</li>
<li>рахунки-фактури з ПДВ за замовчуванням виставляються в електронному вигляді,</li>
<li>Користувач погоджується на електронні рахунки.</li>
</ul>` },
  { heading: "5. Авторські права і захист власності", html: `<p>Усі права на сервіс, код, базу даних і матеріали належать виключно Постачальнику послуг або його ліцензіарам.</p>
<p>Заборонено копіювання, поширення, зміна або зворотне відтворення вихідного коду.</p>
<p>Користувач отримує лише право тимчасового користування. Порушення можуть призвести до негайного розірвання договору з вини Користувача та повідомлення правоохоронних органів.</p>` },
  { heading: "6. Персональні дані та GDPR", html: `<p>Обробка даних регулюється Політикою конфіденційності, доступною за адресою <a href="/uk/dokumenty/polityka-konfidentsiynosti">/dokumenty/polityka-konfidentsiynosti</a>.</p>
<p><strong>Оброблювані дані:</strong></p>
<ul><li>ідентифікаційні дані (ім’я, прізвище, національний номер),</li><li>контактні дані (e-mail, телефон),</li><li>професійні дані (кваліфікації, сертифікати),</li><li>технічні дані (IP, логи).</li></ul>
<p>Дані можуть передаватися до третіх країн (наприклад, США, Індія) із застосуванням стандартних договірних положень.</p>
<p>Зварник є розпорядником своїх даних у межах добровільного надання. Агенції та роботодавці зобов’язані обробляти дані відповідно до чинного законодавства про захист даних.</p>` },
  { heading: "7. Обов’язки користувача", html: `<p>Користувач зобов’язується користуватися сервісом відповідно до чинного законодавства, цих Правил і добрих звичаїв.</p>
<p><strong>Заборонено:</strong></p>
<ul><li>видавати себе за іншу особу,</li><li>надавати обліковий запис третім особам,</li><li>розміщувати незаконний або образливий контент,</li><li>масово збирати дані без згоди.</li></ul>
<p>Зварники мусять підтримувати актуальність даних у профілі.</p>
<p>Агенції та роботодавці зобов’язані обробляти дані законно, не надаючи дані без необхідних згод.</p>` },
  { heading: "8. Скарги", html: `<p>Скарги подаються на адресу <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> або письмово на адресу юридичної особи.</p>
<p>Скарга повинна містити контактні дані, опис проблеми, дату події та вимогу.</p>
<p>Постачальник послуг розгляне скаргу протягом 14 робочих днів від дати її отримання.</p>
<p>У разі відсутності формальних реквізитів може бути надіслано вимогу про доповнення впродовж 7 днів.</p>` },
  { heading: "9. Зміни в Правилах", html: `<p>Постачальник послуг може змінювати Правила за необхідності їх адаптації до чинного законодавства або у зв’язку з функціональними змінами.</p>
<p>Користувачів буде повідомлено електронною поштою щонайменше за 7 днів до набрання змін чинності.</p>
<p>Відсутність заперечень упродовж 7 днів вважається прийняттям змін.</p>` },
  { heading: "10. Прикінцеві положення", html: `<p>Питання, які не врегульовані цими Правилами, регулюються польським правом (закон про надання послуг електронним шляхом, Цивільний кодекс, GDPR).</p>
<p>Спори вирішуються судом загальної юрисдикції за місцезнаходженням Постачальника послуг.</p>
<p>Ці Правила набирають чинності з моменту публікації на <a href="https://flexwelder.com">flexwelder.com</a>.</p>` },
];

const ru = [
  { heading: "1. Определения", html: `<ul>
<li><strong>Поставщик услуг</strong> — FlexWelder Hub Sp. z o.o., юридический адрес: ul. Bojkowska 35A, 44-100 Гливице, Польша.</li>
<li><strong>Сервис</strong> — сайт <a href="https://flexwelder.com">https://flexwelder.com</a>, обеспечивающий управление учетными записями.</li>
<li><strong>Приложение</strong> — FlexWelder Passport.</li>
<li><strong>Пользователь</strong> — Сварщик, Кадровое агентство, Работодатель или Сертификационная организация.</li>
</ul>` },
  { heading: "2. Объем и правила оказания услуг", html: `<p>Платформа предлагает функции в зависимости от типа учетной записи:</p>
<ul><li>сварщики ведут свои паспорта сварщика и дополняют профессиональные данные,</li><li>кадровые агентства управляют сварщиками и коммуницируют с работодателями,</li><li>работодатели просматривают профили кандидатов,</li><li>сертификационные организации имеют доступ к истории сертификации сварщиков.</li></ul>
<p>Отдельные учетные записи могут потребовать проверки личности.</p>` },
  { heading: "3. Заключение и расторжение договора", html: `<p>Договор заключается путем регистрации в Сервисе и принятия настоящих Правил.</p>
<p><strong>Срок договора:</strong></p>
<ul><li>платные услуги — определенный срок (например, 12 месяцев),</li><li>бесплатные услуги — неопределенный срок.</li></ul>
<p>Пользователь может расторгнуть договор письменно или по адресу <a href="mailto:office@flexwelder.com">office@flexwelder.com</a>.</p>
<p>Поставщик услуг может расторгнуть договор с уведомлением за 30 дней без указания причины, или немедленно при нарушении Правил.</p>
<p>Неуплата приводит к блокировке доступа; по истечении 3 месяцев блокировки учетная запись с данными удаляется окончательно.</p>` },
  { heading: "4. Плата и счета", html: `<ul>
<li>пользование может быть платным согласно Прейскуранту,</li>
<li>оплата вносится «авансом» за весь срок договора; возврат при досрочном расторжении не производится,</li>
<li>счета-фактуры с НДС по умолчанию выставляются в электронной форме,</li>
<li>Пользователь соглашается на электронные счета.</li>
</ul>` },
  { heading: "5. Авторские права и защита собственности", html: `<p>Все права на сервис, код, базу данных и материалы принадлежат исключительно Поставщику услуг или его лицензиарам.</p>
<p>Запрещено копировать, распространять, изменять или производить обратное проектирование исходного кода.</p>
<p>Пользователь получает только право временного использования. Нарушения могут привести к немедленному расторжению договора по вине Пользователя и уведомлению правоохранительных органов.</p>` },
  { heading: "6. Персональные данные и GDPR", html: `<p>Обработка данных регулируется Политикой конфиденциальности, доступной по адресу <a href="/ru/dokumenty/politika-konfidentsialnosti">/dokumenty/politika-konfidentsialnosti</a>.</p>
<p><strong>Обрабатываемые данные:</strong></p>
<ul><li>идентификационные данные (имя, фамилия, национальный номер),</li><li>контактные данные (e-mail, телефон),</li><li>профессиональные данные (квалификации, сертификаты),</li><li>технические данные (IP, логи).</li></ul>
<p>Данные могут передаваться в третьи страны (например, США, Индию) с применением стандартных договорных оговорок.</p>
<p>Сварщик является контролером своих данных в части добровольно предоставленных сведений. Агентства и работодатели обязаны обрабатывать данные в соответствии с применимым законодательством о защите данных.</p>` },
  { heading: "7. Обязанности пользователя", html: `<p>Пользователь обязуется использовать сервис в соответствии с применимым законом, настоящими Правилами и добрыми обычаями.</p>
<p><strong>Запрещается:</strong></p>
<ul><li>выдавать себя за других лиц,</li><li>передавать учетную запись третьим лицам,</li><li>размещать незаконный или оскорбительный контент,</li><li>массово собирать данные без согласия.</li></ul>
<p>Сварщики обязаны поддерживать актуальность данных в профиле.</p>
<p>Агентства и работодатели обязаны обрабатывать данные законно, без предоставления данных без необходимых согласий.</p>` },
  { heading: "8. Жалобы", html: `<p>Жалобы подаются на адрес <a href="mailto:office@flexwelder.com">office@flexwelder.com</a> или письменно на юридический адрес.</p>
<p>Жалоба должна содержать контактные данные, описание проблемы, дату события и требование.</p>
<p>Поставщик услуг рассмотрит жалобу в течение 14 рабочих дней с даты ее получения.</p>
<p>При отсутствии формальностей может быть направлен запрос на их восполнение в течение 7 дней.</p>` },
  { heading: "9. Изменение Правил", html: `<p>Поставщик услуг может изменять Правила при необходимости их адаптации к применимому законодательству или в связи с функциональными изменениями.</p>
<p>Пользователи будут уведомлены по электронной почте не менее чем за 7 дней до вступления изменений в силу.</p>
<p>Отсутствие возражений в течение 7 дней означает принятие изменений.</p>` },
  { heading: "10. Заключительные положения", html: `<p>Вопросы, не урегулированные настоящими Правилами, регулируются польским правом (Закон об оказании услуг электронным путем, Гражданский кодекс, GDPR).</p>
<p>Споры разрешаются судом общей юрисдикции по месту нахождения Поставщика услуг.</p>
<p>Настоящие Правила вступают в силу с момента публикации на <a href="https://flexwelder.com">flexwelder.com</a>.</p>` },
];

export const serviceContent: ContentMap = {
  pl,
  en,
  de,
  fr,
  es,
  it,
  nl,
  uk,
  ru,
};
