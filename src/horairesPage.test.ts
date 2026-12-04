import { describe, expect, it } from "vitest";
import { extractXlsxLinks, type XlsxLink } from "./horairesPage.js";

const EXAMS_PAGE_URL = "https://www.unil.ch/fbm/fr/home/ressources/espaces/espace-interne-iufrs/examens.html";
const SCHEDULES_PAGE_URL = "https://www.unil.ch/fbm/fr/home/ressources/espaces/espace-interne-iufrs.html";
const FILES = "https://www.unil.ch/files/live/sites/fbm/files/06-espaces/sciences-infirmieres/";
const FILES_PATH = "/files/live/sites/fbm/files/06-espaces/sciences-infirmieres/";

const EXAM_A26: XlsxLink = {
  url: `${FILES}20261120_horaire_examens_a26.xlsx`,
  text: "20.11.2026 - Horaire Examens session janvier 2027 - Temps plein et temps partiel",
  fileName: "20261120_horaire_examens_a26.xlsx",
};

const P26: XlsxLink = {
  url: `${FILES}20260429_horaire_printemps_2026.xlsx`,
  text: "29.04.2026 - Horaire P26 - Temps plein et temps partiel",
  fileName: "20260429_horaire_printemps_2026.xlsx",
};

const A26: XlsxLink = {
  url: `${FILES}20261201_Horaire_Automne_2026.xlsx`,
  text: "01.12.2026 - Horaire A26 - Temps plein et temps partiel",
  fileName: "20261201_Horaire_Automne_2026.xlsx",
};

// Real extract of the exams page (copied as is).
const EXAMS_PAGE_EXTRACT = `<script id="staticAssetJavascriptHEADER0" src="/generated-resources/be7a30684ff9a25a2cc55bfe0fccc32.min.js"  ></script>
<script type="application/json" id="jahia-data-aggregatedjsHEADER">{"scripts":["/modules/refonte-templates/javascript/datalayer.events.js","/modules/refonte-templates/javascript/mobile_menu.js"]}</script>

</header><div id="overlay-bg" class="overlay-bg" aria-hidden="true"></div>

<div class="breadcrumbs-wrapper">
    <div class="container">
        <div class="breadcrumbs-nav-wrapper">
            <nav aria-label="Fil d'Ariane" class="breadcrumbs">

                <div class="breadcrumbs-item">
            <a href="https://www.unil.ch/unil/fr/home.html" class="breadcrumbs-item-label">Unil</a>
        </div>

        <button id="breadcrumbs-toggle" type="button" aria-label="Afficher les breadcrumbs intermédiaires">
            <span class="breadcrumbs-item-divider" aria-hidden="true">/</span>
            <span class="breadcrumbs-dots">
                    <svg aria-hidden="true" class="icon w-3 h-3">
                        <use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#threeDots12"></use>
                    </svg>
                </span>
                <span class="breadcrumbs-item-divider" aria-hidden="true">/</span>
            </button><span class="breadcrumbs-item-divider" aria-hidden="true">/</span>

        <div class="breadcrumbs-item breadcrumbs-between" >
            <a href="/fbm/fr/home.html" class="breadcrumbs-item-label">Faculté de biologie et de médecine</a>
        </div><span class="breadcrumbs-item-divider" aria-hidden="true">/</span>

			<div class="breadcrumbs-item breadcrumbs-between">
				<a href="/fbm/fr/home/ressources/espaces.html" class="breadcrumbs-item-label">Espaces</a>
				<div class="dropdown-wrapper">
							<button type="button" id="dropdown-btn-espaces" class="dropdown-btn no-visible-label" aria-expanded="false" aria-haspopup="true">
								<span class="sr-only">Ouvrir le menu avec les éléments de même niveau queEspaces</span>
								<svg aria-hidden="true" class="icon icon-bottom">
										<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronBottom12"></use></svg>
								<svg aria-hidden="true" class="icon icon-top">
										<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronTop12"></use></svg>
							</button>
							<div class="dropdown-menu" aria-labelledby="dropdown-btn-espaces" role="menu" aria-hidden="true">
								<a href="/fbm/fr/home/ressources/espaces.html" class="dropdown-menu-item active">Espaces</a>
</div>
						</div>
			</div>
		<span class="breadcrumbs-item-divider" aria-hidden="true">/</span>

			<div class="breadcrumbs-item breadcrumbs-between">
				<a href="/fbm/fr/home/ressources/espaces/espace-interne-iufrs.html" class="breadcrumbs-item-label">Espace Sciences infirmières</a>
				<div class="dropdown-wrapper">
							<button type="button" id="dropdown-btn-espace-interne-iufrs" class="dropdown-btn no-visible-label" aria-expanded="false" aria-haspopup="true">
								<span class="sr-only">Ouvrir le menu avec les éléments de même niveau queEspace Sciences infirmières</span>
								<svg aria-hidden="true" class="icon icon-bottom">
										<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronBottom12"></use></svg>
								<svg aria-hidden="true" class="icon icon-top">
										<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronTop12"></use></svg>
							</button>
							<div class="dropdown-menu" aria-labelledby="dropdown-btn-espace-interne-iufrs" role="menu" aria-hidden="true">
								<a href="/fbm/fr/home/ressources/espaces/espace-interne-eb.html" class="dropdown-menu-item">Espace École de biologie</a>
<a href="/fbm/fr/home/ressources/espaces/espace-interne-em.html" class="dropdown-menu-item">Espace École de médecine</a>
<a href="/fbm/fr/home/ressources/espaces/espace-interne-iufrs.html" class="dropdown-menu-item active">Espace Sciences infirmières</a>
<a href="/fbm/fr/home/ressources/espaces/espace-interne-ed.html" class="dropdown-menu-item">Espace École doctorale</a>
<a href="/fbm/fr/home/ressources/espaces/researcher-area.html" class="dropdown-menu-item">Espace chercheur·euse</a>
<a href="/fbm/fr/home/ressources/espaces/employee-area.html" class="dropdown-menu-item">Espace collaborateur·trice</a>
</div>
						</div>
			</div>
		<span class="breadcrumbs-item-divider" aria-hidden="true">/</span>

			<div class="breadcrumbs-item">
				<span aria-current='page' class='breadcrumbs-item-label'>Examens</span>
				<div class="dropdown-wrapper">
							<button type="button" id="dropdown-btn-examens" class="dropdown-btn no-visible-label" aria-expanded="false" aria-haspopup="true">
								<span class="sr-only">Ouvrir le menu avec les éléments de même niveau queExamens</span>
								<svg aria-hidden="true" class="icon icon-bottom">
										<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronBottom12"></use></svg>
								<svg aria-hidden="true" class="icon icon-top">
										<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronTop12"></use></svg>
							</button>
							<div class="dropdown-menu" aria-labelledby="dropdown-btn-examens" role="menu" aria-hidden="true">
								<a href="/fbm/fr/home/ressources/espaces/espace-interne-iufrs/examens.html" class="dropdown-menu-item active">Examens</a>
</div>
						</div>
			</div></nav>

        </div>
    </div>
</div><main class="pb-vsp-2xl">
    <div class="container">
		<div class="main-grid-wrapper">
			<div class="main-grid-left">
				<nav aria-label="Navigation secondaire" class="secondary-nav"><a href="/fbm/fr/home/ressources/espaces/espace-interne-iufrs.html" class="parent-item" aria-label="vers la page parente Espace Sciences infirmières"><span class="parent-item-icon" aria-hidden="true"><svg aria-hidden="true" class="icon"><use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronLeft12"></use></svg></span><span>Espace Sciences infirmières</span></a><ul class="secondary-nav-list"><li class="item active" ><a href="/fbm/fr/home/ressources/espaces/espace-interne-iufrs/examens.html" aria-current="false">Examens</a></li></ul></nav></div>

			<div class="main-grid-right">
			          <span class="main-grid-divider" aria-hidden="true"></span>
                    <span class="main-grid-divider-bottom main-grid-divider-bottom--blue" aria-hidden="true"></span>
                    <header class="main-grid-block">
                        <div class="post-header">
                            <h1 class="post-header-title">Examens</h1>
                            <div class="mt-8 md:mt-10">
    <div class="resources summary">
        <div class="resources-corner" aria-hidden="true">
            <div class="resources-corner-triangle-wrapper">
                <div class="resources-corner-triangle"></div>
            </div>
        </div>
        <div class="resources-links">
            <h2 class="summary-title">Sommaire</h2>
            <div class="resources-item-link-wrapper">
                                    <a href="#dates-horaires-examens-rt" class="link p-200">Dates et informations pratiques</a>
                                </div>
                            <div class="resources-item-link-wrapper">
                                    <a href="#verifications-a-effectuer-avant-tout-examen-en-ligne-rt" class="link p-200">Examens en ligne</a>
                                </div>
                            <div class="resources-item-link-wrapper">
                                    <a href="#consultation-des-epreuves-ecrits-rt" class="link p-200">Consultation des épreuves écrits</a>
                                </div>
                            </div>
    </div>
</div></div>
                    </header>
                <a  id="dates-horaires-examens-rt" class="main-grid-block"></a>
            <section class="main-grid-block mb-16 md:mb-26" ><h2 class="section-title">Dates et informations pratiques</h2>
<div class="prose sm:prose-sm max-w-full" >
            <h3>Dates et horaires</h3>

<h4>Horaires Examens - Session janvier 2027</h4>

<p><u><a href="/files/live/sites/fbm/files/06-espaces/sciences-infirmieres/20261120_horaire_examens_a26.xlsx" title="20261120_horaire_examens_a26.xlsx">20.11.2026 - Horaire Examens session janvier 2027 - Temps plein et temps partiel</a></u></p>

<h3>D&eacute;roulement des examens &eacute;crits</h3>

<h4>Installation des &eacute;tudiants et &eacute;tudiantes</h4>

<p>L&rsquo;heure indiqu&eacute;e dans le programme d&eacute;finitif de la session correspond &agrave; l&rsquo;heure du d&eacute;but de l&rsquo;examen. L&rsquo;entr&eacute;e dans la salle se fait&nbsp;<strong>dix minutes (10 min.) avant</strong>.</p>

<h4>Effets personnels</h4>

<p>Les &eacute;tudiants laissent leurs effets personnels (y compris <strong>t&eacute;l&eacute;phone et&nbsp;montres connect&eacute;es</strong>) &agrave; l&rsquo;entr&eacute;e de la salle ou sur les c&ocirc;t&eacute;s de celle-ci, except&eacute; de quoi &eacute;crire et de leur&nbsp;<strong>carte d&rsquo;&eacute;tudiant</strong><strong>&nbsp;</strong>qu&rsquo;ils ou elles d&eacute;poseront en &eacute;vidence sur&nbsp;la table. Les &eacute;tudiants veillent &agrave; ce que leurs t&eacute;l&eacute;phones ou montres connect&eacute;s n&rsquo;&eacute;mettent aucun son ni vibration durant l&rsquo;examen.</p>

<p>S&rsquo;il s&rsquo;agit d&rsquo;un examen &agrave; livre ouvert, les &eacute;tudiants sont autoris&eacute;s &agrave; utiliser le mat&eacute;riel&nbsp;qui aura &eacute;t&eacute; communiqu&eacute; par l&rsquo;enseignant ou l&#39;enseignante.</p>

<p>Il est conseill&eacute; aux &eacute;tudiants de venir avec le minimum d&#39;affaires personnelles et surtout aucune valeur personnelle.&nbsp;L&rsquo;IUFRS d&eacute;cline toute responsabilit&eacute; en cas de vol ou de perte&nbsp;d&#39;effet personnel. Les salles n&#39;&eacute;tant pas toutes &eacute;quip&eacute;es d&#39;une horloge, il est conseill&eacute; aux &eacute;tudiants de se munir d&#39;une montre non-connect&eacute;e.</p>

<h4>Examen papier</h4>

<p>Les &eacute;nonc&eacute;s et feuilles de brouillons fournis par l&rsquo;IUFRS sont install&eacute;s&nbsp;par les surveillants&nbsp;avant l&rsquo;heure de d&eacute;but de l&rsquo;examen et&nbsp;en laissant un espace suffisant entre les diff&eacute;rentes places (feuilles de brouillon pos&eacute;es sur les &eacute;nonc&eacute;s). Les &eacute;tudiants&nbsp;s&rsquo;installent aux endroits o&ugrave; se trouvent les feuilles. Les feuilles de brouillons sont r&eacute;cup&eacute;r&eacute;es &agrave; la fin de l&rsquo;examen par les surveillants.</p>

<h4>Examen Moodle sur ordinateur personnel (BYOD&nbsp;&ndash;&nbsp;bring your own device)</h4>

<p>Des feuilles de brouillons sont install&eacute;es par les surveillants&nbsp;avant l&rsquo;heure de d&eacute;but de l&rsquo;examen&nbsp;en laissant un espace suffisant entre les diff&eacute;rentes places. Les &eacute;tudiants s&rsquo;installent avec leur ordinateur&nbsp;aux endroits o&ugrave; se trouvent les feuilles. Les&nbsp;feuilles de brouillons sont r&eacute;cup&eacute;r&eacute;es &agrave; la fin de l&rsquo;examen par les surveillants.</p>

<h3><br />
D&eacute;but de l&rsquo;examen</h3>

<p>Les &eacute;tudiants&nbsp;<strong>attendent que le ou la surveillante donne l&rsquo;autorisation de commencer l&rsquo;examen avant de consulter les &eacute;nonc&eacute;s ou d&rsquo;ouvrir la page Moodle</strong>&nbsp;pr&eacute;vue&nbsp;pour leur examen. Le temps &agrave; disposition commence &agrave; s&rsquo;&eacute;couler&nbsp;au moment de&nbsp;l&rsquo;annonce de d&eacute;but d&rsquo;examen. Le ou la surveillante annonce l&rsquo;heure de fin pr&eacute;vue.</p>

<p>Certains examens Moodle ont un d&eacute;compte automatique qui se met en route au moment&nbsp;o&ugrave; l&rsquo;&eacute;tudiant commence son examen, dans ce cas c&rsquo;est ce d&eacute;compte qui fait foi.</p>

<p>&Agrave; moins que cela n&#39;ait &eacute;t&eacute; pr&eacute;vu autrement et communiqu&eacute; par l&rsquo;enseignant, <strong>il&nbsp;est&nbsp;interdit d&rsquo;ouvrir toute autre page internet&nbsp;</strong>que celle(s) de l&rsquo;espace Moodle de l&rsquo;examen&nbsp;concern&eacute;, ou autre document sur son ordinateur. Tout&nbsp;<strong>copier-coller ou capture d&rsquo;&eacute;cran&nbsp;sont interdits</strong>.</p>

<h3>V&eacute;rification des pr&eacute;sences et de l&rsquo;identit&eacute;</h3>

<p>Les &eacute;tudiants&nbsp;s&rsquo;installent avec leur ordinateur aux endroits o&ugrave; se trouvent les feuilles en d&eacute;posant leur carte d&rsquo;&eacute;tudiant&middot;e de fa&ccedil;on visible sur la table, le ou la surveillante passe dans&nbsp;les rangs pour s&rsquo;assurer de l&rsquo;identit&eacute; des personnes pr&eacute;sentes&nbsp;et faire&nbsp;<strong>signer la feuille de pr&eacute;sence</strong>.</p>

<h3>D&eacute;roulement de l&rsquo;examen</h3>

<p>Les &eacute;changes entre les &eacute;tudiants sont interdits. Si l&#39;&eacute;tudiant a besoin de quelque chose il ou elle doit s&rsquo;adresser &agrave; la personne qui surveille l&rsquo;examen.</p>

<p>En cas de besoin d&rsquo;utiliser les WC, l&rsquo;&eacute;tudiant s&rsquo;adresse &agrave; la personne qui surveille l&rsquo;examen, un seul &eacute;tudiant &agrave; la fois peut se rendre aux WC.</p>

<p>Les &eacute;tudiants qui consommeraient des boissons ou de la nourriture sont pri&eacute;s de faire&nbsp;en sorte que cela n&rsquo;incommode pas les autres &eacute;tudiants.</p>

<p>Les &eacute;tudiants arrivant en&nbsp;<strong>retard</strong>&nbsp;sont autoris&eacute;s &agrave; passer leur examen, mais&nbsp;<strong>sans temps suppl&eacute;mentaire</strong>&nbsp;et sont pri&eacute;s de s&rsquo;installer discr&egrave;tement afin de ne pas d&eacute;ranger&nbsp;les autres &eacute;tudiants.</p>

<h3>Fin de l&rsquo;examen&nbsp;</h3>

<p>15 minutes avant la fin de l&rsquo;examen le ou la surveillante annonce le temps restant, ainsi que 5 minutes avant la fin. &Agrave; la fin du temps &eacute;coul&eacute;, les &eacute;tudiants rendent leurs copies. Pour les examens en ligne, le ou la surveillante&nbsp;s&rsquo;assure que les &eacute;tudiants terminent leur examen (except&eacute; d&eacute;compte automatique moodle, pour lequel le d&eacute;compte fait foi).</p>

<p>Les candidat&middot;es r&eacute;cup&egrave;rent leurs affaires et sortent de la salle en silence. Si des &eacute;tudiants rendent leur copie ou terminent leur examen BYOD avant le temps imparti, ils ou elles sont pri&eacute;es de quitter la salle en silence.</p>

<h3>Suspicion de fraude</h3>

<p>En cas de suspicion de fraude, le ou la surveillante&nbsp;prend note de l&rsquo;identit&eacute; de la personne et de ce qu&rsquo;il ou elle a constat&eacute;. Il transmet cette information&nbsp;au responsable de&nbsp;l&rsquo;enseignement par &eacute;crit.</p>

<p>&Agrave; la fin de l&rsquo;examen le ou la surveillante informe l&rsquo;&eacute;tudiant concern&eacute; de ce qu&rsquo;il ou elle a constat&eacute; et qu&rsquo;il ou elle a transmis l&rsquo;information au responsable de l&rsquo;enseignement concern&eacute;.</p>

<p>Selon l&rsquo;Article 39 du R&egrave;glement G&eacute;n&eacute;ral des Etudes (RGE): <em>&laquo;&nbsp;Le 0 est une sanction r&eacute;serv&eacute;e&nbsp;aux cas de fraude, tentative de fraude, plagiat ou absence non justifi&eacute;e. Le 0 n&rsquo;est pas une&nbsp;note et ne peut en aucun cas contribuer &agrave; une moyenne ou &ecirc;tre l&rsquo;objet d&rsquo;une tol&eacute;rance. Le&nbsp;0 est donc dans tous les cas&nbsp;<strong>&eacute;liminatoire</strong>&nbsp;(au sens de l&rsquo;Art. 38 infra) [...].&nbsp;&raquo;</em></p>

<h3><strong>Consultation des examens</strong></h3>

<p>Mardi 28.07.2026 de 09h &agrave; 13h</p>

<p>Jeudi 30.07.2026 de 13h &agrave; 17h</p>
</div>`;

// Real extract of the schedules page (copied as is).
const SCHEDULES_PAGE_EXTRACT = `</div>
    </section><a  id="bouton" class="main-grid-block"></a>
            <section class="main-grid-block mb-16 md:mb-26" ><div style="display: flex; flex-wrap: wrap; gap: 1rem;">
			<a title="Plans d&#039;études et mémoires MScSI" href="/fbm/fr/home/menuinst/formation/sciences-infirmieres/master-icls-mscsi/plans-etudes.html#plans-d-etudes"
         class="btn btn-primary"
    ><img src="/files/live/sites/systemsite/files/Icons/call-to-action/invoice24.svg" aria-hidden="true" class="icon mb-0 mt-0  icon-white-filter" />
		<span>Plans d&#039;études et mémoires MScSI</span>
	<svg aria-hidden="true" class="icon">
		<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronRight24"></use></svg>
</a><a title="Plans d&#039;études, stages et mémoires MScIPS" href="/fbm/fr/home/menuinst/formation/sciences-infirmieres/maitrise-universitaire-ips-mscips/plans-etudes.html#plans-d-etudes"
         class="btn btn-primary"
    ><img src="/files/live/sites/systemsite/files/Icons/call-to-action/invoice24.svg" aria-hidden="true" class="icon mb-0 mt-0  icon-white-filter" />
		<span>Plans d&#039;études, stages et mémoires MScIPS</span>
	<svg aria-hidden="true" class="icon">
		<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronRight24"></use></svg>
</a></section><a  id="horaires-et-plans-de-salles-rt" class="main-grid-block"></a>
            <section class="main-grid-block mb-8" ><h2 class="section-title">Horaires et plans de salles</h2>
<div class="prose sm:prose-sm max-w-full" >
            <h4>Horaires - Semestre printemps 2026 (P26)</h4>

<p><a href="/files/live/sites/fbm/files/06-espaces/sciences-infirmieres/20260429_horaire_printemps_2026.xlsx" title="20260429_horaire_printemps_2026.xlsx (20260429_Horaire_Printemps_2026.xlsx)">29.04.2026 -&nbsp;Horaire P26 - Temps plein et temps partiel</a></p>

<h4>Horaires - Semestre automne 2026 (A26)</h4>

<p><u><a href="/files/live/sites/fbm/files/06-espaces/sciences-infirmieres/20261201_Horaire_Automne_2026.xlsx" title="20261201_Horaire_Automne_2026.xlsx">01.12.2026 - Horaire A26 - Temps plein et temps partiel</a></u></p>

<h4>Plans de salles</h4>

<p>Vous trouverez ici le plan des salles du CHUV et&nbsp;le plan d&#39;acc&egrave;s aux salles&nbsp;de la HES-SO.</p>
</div>
    </section><a  id="examens" class="main-grid-block"></a>
            <section class="main-grid-block mb-8" ><div class="section-title-wrapper">

    <h2 class="section-title">Examens</h2>
    </div>

<div class="grid grid-cols-1 md:grid-cols-1 gap-3">
<article data-attr-gtagteaser="basic_page_teaser">
	<a title="Examens" href="/fbm/fr/home/ressources/espaces/espace-interne-iufrs/examens.html"
         class="page-teaser page-teaser-extra-small"
    ><div class="page-teaser-gradient" aria-hidden="true"></div>
	<div class="page-teaser-gradient-hover" aria-hidden="true"></div>
	<div class="page-teaser-content">
		<div class="page-teaser-icon arrow-slide">
					<svg aria-hidden="true" class="icon">
						<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronRight12"></use></svg>
					<svg aria-hidden="true" class="icon">
						<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronRight12"></use></svg>
				</div>
			<h3 class="page-teaser-title">Examens</h3>
		<p class="page-teaser-description">Déroulement, examens en ligne, consultations des épreuves</p>
			</div>
	</a></article></section><a  id="contenu-standard-6-rt" class="main-grid-block"></a>
            <section class="main-grid-block mb-16 md:mb-26" ><div class="prose sm:prose-sm max-w-full" >
            <p>Veuillez vous r&eacute;f&eacute;rer au <a href="https://www.unil.ch/unil/fr/home/menuinst/etudier/calendriers-academiques.html" target="_blank">calendrier acad&eacute;mique de l&#39;UNIL</a> afin de conna&icirc;tre les p&eacute;riodes de cours et d&#39;examens.<br />
Pour toute question, contactez le <a href="javascript:void(location.href='mailto:'+String.fromCharCode(105,117,102,114,115,45,101,99,111,108,101,64,117,110,105,108,46,99,104))">secr&eacute;tariat aux &eacute;tudes</a>.</p>
</div>
    </section><a  id="teasers-avec-texte" class="main-grid-block"></a>
            <section class="main-grid-block-wide mb-16 md:mb-26" ><div class="section-title-wrapper">

    <div class="section-title"></div>
    </div>

<div class="grid grid-cols-1 md:grid-cols-3 gap-3">
<article data-attr-gtagteaser="basic_page_teaser">
	<a title="Institut universitaire de formation et de recherche en soins" href="/fbm/fr/home/menuinst/faculte/organisation/iufrs.html"
         class="page-teaser page-teaser-extra-small"
    ><div class="page-teaser-gradient" aria-hidden="true"></div>
	<div class="page-teaser-gradient-hover" aria-hidden="true"></div>
	<div class="page-teaser-content">
		<div class="page-teaser-icon arrow-slide">
					<svg aria-hidden="true" class="icon">
						<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronRight12"></use></svg>
					<svg aria-hidden="true" class="icon">
						<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronRight12"></use></svg>
				</div>
			<h3 class="page-teaser-title">Institut universitaire de formation et de recherche en soins</h3>
		<p class="page-teaser-description">Administration, événements et contacts</p>
			</div>
	</a></article><article data-attr-gtagteaser="basic_page_teaser">
	<a title="Offre de formation en sciences infirmières" href="/fbm/fr/home/menuinst/formation/sciences-infirmieres.html"
         class="page-teaser page-teaser-extra-small"
    ><div class="page-teaser-gradient" aria-hidden="true"></div>
	<div class="page-teaser-gradient-hover" aria-hidden="true"></div>
	<div class="page-teaser-content">
		<div class="page-teaser-icon arrow-slide">
					<svg aria-hidden="true" class="icon">
						<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronRight12"></use></svg>
					<svg aria-hidden="true" class="icon">
						<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronRight12"></use></svg>
				</div>
			<h3 class="page-teaser-title">Offre de formation en sciences infirmières</h3>
		<p class="page-teaser-description">Masters &amp; doctorat</p>
			</div>
	</a></article><article data-attr-gtagteaser="basic_page_teaser">
	<a title="Recherche en sciences infirmières" href="/fbm/fr/home/menuinst/recherche/sciences-infirmieres.html"
         class="page-teaser page-teaser-extra-small"
    ><div class="page-teaser-gradient" aria-hidden="true"></div>
	<div class="page-teaser-gradient-hover" aria-hidden="true"></div>
	<div class="page-teaser-content">
		<div class="page-teaser-icon arrow-slide">
					<svg aria-hidden="true" class="icon">
						<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronRight12"></use></svg>
					<svg aria-hidden="true" class="icon">
						<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronRight12"></use></svg>
				</div>
			<h3 class="page-teaser-title">Recherche en sciences infirmières</h3>
		<p class="page-teaser-description">Groupes de rercherche</p>
			</div>
	</a></article></div>
</section></div>
		</div>
	</div>
</main><footer class="subfooter">
                <div class="container subfooter-main">
                    <div class="flex flex-col items-start">
                        <h3 class="subfooter-entity"><a href="/fbm/fr/home/ressources/espaces/espace-interne-iufrs.html">Espace Sciences infirmières</a></h3>
                        </div>
                    <div>
                        <div class="subfooter-title">Adresse</div>
                        <address class="p-400">
                            Route de la Corniche 10 <br />
	Bâtiment Proline<br />
	CH-1015 Lausanne<br />
	Suisse</address>
                    </div>
                    <div>
						</div>
                    <div>
                        <ul class="subfooter-list">
                            </ul>
                    </div>
                </div>

<script type="text/javascript">
						refreshMobileMenuClickHandler('/fbm/fr/home/ressources/espaces/espace-interne-iufrs.mobileMenu.do');
					</script>


</footer>
        <footer class="footer">
            <div class="footer-faculty">
                    <ul class="footer-breadcrumb">
                        <li>
            <a href="https://www.unil.ch/unil/fr/home.html" class="footer-crumb">
                <span class="footer-crumb-icon">
                    <svg aria-hidden="true" class="icon">
                        <use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#chevronLeft16"></use>
                    </svg>
                </span>
                <span>Unil</span>
            </a>
        </li></ul>
                </div><div class="container">
				<button type="button" class="back-to-top" aria-label="Retour en haut de la page">
					<svg aria-hidden="true" class="icon w-6 h-6">
						<use href="/modules/refonte-assets/icons/icons.svg?refresh20250911#goToTop24"></use>
                    </svg>
				</button>
				<h2 class="sr-only">Pied-de-page</h2>
				<div class="footer-top">
                        <div class="footer-top-faculties">
							<div class="footer-title">
									Entités</div>
							<ul class="footer-list">
								<li  >
       		<a href="/fbm/fr/home/menuinst/recherche/ssf.html" title="Sciences fondamentales" class="link link-contrasted p-400" rel="noreferrer">
	            Recherche fondamentale</a>
		</li><li  >
       		<a href="/fbm/fr/home/menuinst/recherche/ssc.html" title="Sciences cliniques" class="link link-contrasted p-400" rel="noreferrer">
	            Recherche clinique</a>
		</li><li  >
       		<a href="/fbm/fr/home/menuinst/faculte/organisation/eb.html" title="École de biologie" class="link link-contrasted p-400" rel="noreferrer">
	            École de biologie</a>
		</li><li  >
       		<a href="/fbm/fr/home/menuinst/faculte/organisation/em.html" title="École de médecine" class="link link-contrasted p-400" rel="noreferrer">
	            École de médecine</a>
		</li><li  >
       		<a href="/fbm/fr/home/menuinst/faculte/organisation/iufrs.html" title="Institut universitaire de formation et de recherche en soins" class="link link-contrasted p-400" rel="noreferrer">
	            Institut universitaire de formation et de recherche en soins</a>
		</li><li  >
       		<a href="/fbm/fr/home/menuinst/faculte/organisation/ed.html" title="École doctorale" class="link link-contrasted p-400" rel="noreferrer">
	            École doctorale</a>
		</li></ul>
						</div>

                        <div class="">
							<div class="footer-title">
									Espaces internes</div>
							<ul class="footer-list">
`;

const A26_TEXT = "01.12.2026 - Horaire A26 - Temps plein et temps partiel";

const variants: { description: string; html: string; pageUrl: string; expected: XlsxLink[] }[] = [
  {
    description: "V1: href in single quotes",
    html: `<a href='${FILES_PATH}20261120_horaire_examens_a26.xlsx' title='20261120_horaire_examens_a26.xlsx'>20.11.2026 - Horaire Examens session janvier 2027 - Temps plein et temps partiel</a>`,
    pageUrl: EXAMS_PAGE_URL,
    expected: [EXAM_A26],
  },
  {
    description: "V2: relative path without a leading slash is resolved from the page folder",
    html: `<a href="20261120_horaire_examens_a26.xlsx">20.11.2026 - Horaire Examens session janvier 2027 - Temps plein et temps partiel</a>`,
    pageUrl: EXAMS_PAGE_URL,
    expected: [
      {
        ...EXAM_A26,
        url: "https://www.unil.ch/fbm/fr/home/ressources/espaces/espace-interne-iufrs/20261120_horaire_examens_a26.xlsx",
      },
    ],
  },
  {
    description: "V3: absolute URL is kept unchanged",
    html: `<a href="${FILES}20261201_Horaire_Automne_2026.xlsx">${A26_TEXT}</a>`,
    pageUrl: SCHEDULES_PAGE_URL,
    expected: [A26],
  },
  {
    description: "V4: keeps a link to another domain (documents current behavior, not a chosen rule)",
    html: `<a href="https://example.org/20261201_Horaire_Automne_2026.xlsx">${A26_TEXT}</a>`,
    pageUrl: SCHEDULES_PAGE_URL,
    expected: [{ ...A26, url: "https://example.org/20261201_Horaire_Automne_2026.xlsx" }],
  },
  {
    description: "V5: upper-case .XLSX extension is accepted",
    html: `<a href="${FILES_PATH}20261201_Horaire_Automne_2026.XLSX">${A26_TEXT}</a>`,
    pageUrl: SCHEDULES_PAGE_URL,
    expected: [
      {
        ...A26,
        url: `${FILES}20261201_Horaire_Automne_2026.XLSX`,
        fileName: "20261201_Horaire_Automne_2026.XLSX",
      },
    ],
  },
  {
    description: "V6: title before href, attributes on several lines",
    html: `<a title="20260429_horaire_printemps_2026.xlsx"
   href="${FILES_PATH}20260429_horaire_printemps_2026.xlsx"
   class="btn btn-primary"
>29.04.2026 -&nbsp;Horaire P26 - Temps plein et temps partiel</a>`,
    pageUrl: SCHEDULES_PAGE_URL,
    expected: [P26],
  },
  {
    description: "V7: other extensions (.xls, .pdf, .xlsx.html) are ignored",
    html:
      `<a href="${FILES_PATH}20261201_Horaire_Automne_2026.xls">${A26_TEXT}</a>` +
      `<a href="${FILES_PATH}20261201_Horaire_Automne_2026.pdf">${A26_TEXT}</a>` +
      `<a href="${FILES_PATH}20261201_Horaire_Automne_2026.xlsx.html">${A26_TEXT}</a>`,
    pageUrl: SCHEDULES_PAGE_URL,
    expected: [],
  },
  {
    description: "V8: file name outside a link and <a> without href are ignored",
    html: `<p>20261201_Horaire_Automne_2026.xlsx</p><a  id="horaires-et-plans-de-salles-rt" class="main-grid-block"></a>`,
    pageUrl: SCHEDULES_PAGE_URL,
    expected: [],
  },
  {
    description: "V9: empty HTML",
    html: "",
    pageUrl: SCHEDULES_PAGE_URL,
    expected: [],
  },
];

describe("extractXlsxLinks", () => {
  describe("real page extracts", () => {
    it("E1: exams page returns only the exam schedule link", () => {
      expect(extractXlsxLinks(EXAMS_PAGE_EXTRACT, EXAMS_PAGE_URL)).toStrictEqual([EXAM_A26]);
    });

    it("E2: schedules page returns the spring and autumn links, in page order", () => {
      expect(extractXlsxLinks(SCHEDULES_PAGE_EXTRACT, SCHEDULES_PAGE_URL)).toStrictEqual([P26, A26]);
    });
  });

  describe("variants", () => {
    it.each(variants)("$description", ({ html, pageUrl, expected }) => {
      expect(extractXlsxLinks(html, pageUrl)).toStrictEqual(expected);
    });
  });

  it("F1: every returned link has exactly url, text and fileName, all strings", () => {
    const links = [
      ...extractXlsxLinks(EXAMS_PAGE_EXTRACT, EXAMS_PAGE_URL),
      ...extractXlsxLinks(SCHEDULES_PAGE_EXTRACT, SCHEDULES_PAGE_URL),
    ];
    expect(links).toHaveLength(3);
    for (const link of links) {
      expect(Object.keys(link).sort()).toStrictEqual(["fileName", "text", "url"]);
      expect(typeof link.url).toBe("string");
      expect(typeof link.text).toBe("string");
      expect(typeof link.fileName).toBe("string");
    }
  });
});
