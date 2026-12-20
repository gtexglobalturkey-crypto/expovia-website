import { Link } from "react-router-dom";

import LegalPage from "../components/legal/LegalPage";
import SEO from "../components/seo/SEO";

// Analog Life gizlilik politikası (EN/TR). Uygulama deposundaki docs/release metniyle aynı tutulmalı.
const sectionsEn = [
  {
    id: "s1",
    title: "1. App and publisher",
    content: (
      <>
        <p>Türkçe sürüm: <Link to="/analog-life/privacy/tr">Analog Life Gizlilik Politikası</Link></p>
        <p>Analog Life is a desk-themed home screen app for Android, published by VIAFA (package name <code>com.viafa.analoglife</code>). This policy covers the Analog Life app only, not other VIAFA apps or this website.</p>
      </>
    ),
  },
  {
    id: "s2",
    title: "2. Summary",
    content: (
      <>
        <p>There is no account, no advertising, no analytics and no crash reporting. We run no servers for the app. What you write and the photo you choose stay on your device and are never sent to us. The app uses the internet only while you have its radio switched on.</p>
      </>
    ),
  },
  {
    id: "s3",
    title: "3. Data stored on your device",
    content: (
      <>
        <ul>
          <li>Notes and when they were last changed.</li>
          <li>The text you write on the typewriter.</li>
          <li>A copy of the photo you pick for the frame. It is chosen with the Android photo picker; the app cannot see the rest of your gallery.</li>
          <li>The alarm time and whether it is on.</li>
          <li>The radio volume and station.</li>
        </ul>
        <p>This data is kept in the app&apos;s private storage and used only to run the feature it belongs to.</p>
      </>
    ),
  },
  {
    id: "s4",
    title: "4. Information read but not stored",
    content: (
      <>
        <ul>
          <li><strong>Installed apps:</strong> the list of apps that can be launched is read to show and open them from the desk drawer. It does not leave your device.</li>
          <li><strong>Dialled numbers:</strong> a number you dial on the desk telephone is handed to your phone app, and you place the call there. Analog Life does not read your call history or contacts.</li>
        </ul>
      </>
    ),
  },
  {
    id: "s5",
    title: "5. Internet radio",
    content: (
      <>
        <p>When you switch the radio on, your device connects directly to the station&apos;s streaming server. As with any internet connection, that server can see your IP address and technical details such as the time of the connection and the type of player. Analog Life does not send it your notes, photo, name or a user identifier, and does not tell us what you listen to. No connection is made while the radio is off.</p>
        <p>The station is The Classical Station (WCPE, <a href="https://theclassicalstation.org/privacy-policy/">theclassicalstation.org</a>); its stream is delivered by streamtheworld.com servers. The privacy policies of those services apply to their servers.</p>
      </>
    ),
  },
  {
    id: "s6",
    title: "6. What you choose to send to other apps",
    content: (
      <>
        <p>These happen only when you take the action. The privacy policy of the app or service that opens then applies.</p>
        <ul>
          <li>A search typed on the newspaper opens as a Google search in your browser.</li>
          <li>Share hands your text to the app you select.</li>
          <li>The VIAFA picture on the wall opens VIAFA&apos;s page on Google Play.</li>
          <li>The desk can open apps such as the camera, calendar, contacts, email, WhatsApp or YouTube (or the YouTube website). Analog Life does not read the data inside them.</li>
        </ul>
      </>
    ),
  },
  {
    id: "s7",
    title: "7. Backup",
    content: (
      <>
        <p>If Android backup is on, app data (notes, typewriter text, photo, alarm and radio settings) may be backed up to your own Google account or moved to a new device. Android does this; we cannot access those backups. You control it in your device settings.</p>
      </>
    ),
  },
  {
    id: "s8",
    title: "8. Permissions",
    content: (
      <>
        <ul>
          <li><strong>Notifications, alarms &amp; reminders, full-screen notification:</strong> to ring the alarm on time, show it on the lock screen and let you silence it.</li>
          <li><strong>Internet and network state:</strong> to play the radio and to tell you when there is no connection.</li>
          <li><strong>Foreground service, wake lock and vibration:</strong> so the alarm can ring and vibrate with the app closed and the radio can play with the screen off.</li>
          <li><strong>Run at startup:</strong> to set your alarm again after the phone restarts.</li>
        </ul>
      </>
    ),
  },
  {
    id: "s9",
    title: "9. Keeping and deleting data",
    content: (
      <>
        <p>You can edit your notes, typewriter text and photo in the app. To delete all app data on the device, clear the app&apos;s storage in Android settings or uninstall the app. Backups are managed in your Google backup settings.</p>
      </>
    ),
  },
  {
    id: "s10",
    title: "10. Children",
    content: (
      <>
        <p>Analog Life is intended for adults aged 25 and over and is not designed for children. The app does not ask your age, and we do not collect personal information from children or adults through it.</p>
      </>
    ),
  },
  {
    id: "s11",
    title: "11. Changes to this policy",
    content: (
      <>
        <p>If the app changes in a way that affects how information is handled, we will update this page with a new date.</p>
      </>
    ),
  },
  {
    id: "s12",
    title: "12. Contact",
    content: (
      <>
        <p>Questions about this policy: <a href="mailto:info@expoviafair.com">info@expoviafair.com</a> · VIAFA, <a href="https://expoviafair.com">expoviafair.com</a>.</p>
      </>
    ),
  },
];

const sectionsTr = [
  {
    id: "s1",
    title: "1. Uygulama ve yayıncı",
    content: (
      <>
        <p>English version: <Link to="/analog-life/privacy">Analog Life Privacy Policy</Link></p>
        <p>Analog Life, VIAFA tarafından yayımlanan, Android için masa temalı bir ana ekran uygulamasıdır (paket adı <code>com.viafa.analoglife</code>). Bu politika yalnızca Analog Life uygulamasını kapsar; diğer VIAFA uygulamalarını ve bu web sitesini kapsamaz.</p>
      </>
    ),
  },
  {
    id: "s2",
    title: "2. Kısaca",
    content: (
      <>
        <p>Hesap, reklam, kullanım analizi ve çökme raporu yoktur. Uygulama için sunucu çalıştırmıyoruz. Yazdıklarınız ve seçtiğiniz fotoğraf cihazınızda kalır, bize hiçbir zaman gönderilmez. Uygulama interneti yalnızca radyosu açıkken kullanır.</p>
      </>
    ),
  },
  {
    id: "s3",
    title: "3. Cihazınızda saklanan veriler",
    content: (
      <>
        <ul>
          <li>Notlar ve son değiştirilme zamanları.</li>
          <li>Daktiloda yazdığınız metin.</li>
          <li>Çerçeve için seçtiğiniz fotoğrafın bir kopyası. Fotoğraf Android fotoğraf seçicisiyle alınır; uygulama galerinizin geri kalanını göremez.</li>
          <li>Alarm saati ve açık olup olmadığı.</li>
          <li>Radyo ses düzeyi ve istasyon bilgisi.</li>
        </ul>
        <p>Bu veriler uygulamanın özel alanında tutulur ve yalnızca ilgili özelliği çalıştırmak için kullanılır.</p>
      </>
    ),
  },
  {
    id: "s4",
    title: "4. Okunan ama saklanmayan bilgiler",
    content: (
      <>
        <ul>
          <li><strong>Yüklü uygulamalar:</strong> çekmecede göstermek ve açmak için başlatılabilir uygulamaların listesi okunur. Liste cihazınızdan çıkmaz.</li>
          <li><strong>Çevrilen numaralar:</strong> masadaki telefonda çevirdiğiniz numara telefon uygulamanıza aktarılır; aramayı orada siz başlatırsınız. Analog Life arama geçmişinizi ve kişilerinizi okumaz.</li>
        </ul>
      </>
    ),
  },
  {
    id: "s5",
    title: "5. İnternet radyosu",
    content: (
      <>
        <p>Radyoyu açtığınızda cihazınız istasyonun yayın sunucusuna doğrudan bağlanır. Her internet bağlantısında olduğu gibi sunucu IP adresinizi ve bağlantı saati, oynatıcı türü gibi teknik bilgileri görebilir. Analog Life bu sunucuya notlarınızı, fotoğrafınızı, adınızı veya bir kullanıcı kimliği göndermez; ne dinlediğinizi bize bildirmez. Radyo kapalıyken bağlantı kurulmaz.</p>
        <p>İstasyon The Classical Station&apos;dır (WCPE, <a href="https://theclassicalstation.org/privacy-policy/">theclassicalstation.org</a>); yayını streamtheworld.com sunucuları iletir. Bu sunucular için ilgili hizmetlerin gizlilik politikaları geçerlidir.</p>
      </>
    ),
  },
  {
    id: "s6",
    title: "6. Sizin isteğinizle başka uygulamalara aktarılanlar",
    content: (
      <>
        <p>Bunlar yalnızca siz işlemi yaptığınızda olur. Sonrasında açılan uygulamanın veya hizmetin gizlilik politikası geçerlidir.</p>
        <ul>
          <li>Gazeteye yazdığınız arama, tarayıcınızda Google araması olarak açılır.</li>
          <li>Paylaş, metninizi seçtiğiniz uygulamaya verir.</li>
          <li>Duvardaki VIAFA tablosu, VIAFA&apos;nın Google Play sayfasını açar.</li>
          <li>Masa; kamera, takvim, kişiler, e-posta, WhatsApp veya YouTube (ya da YouTube sitesi) açabilir. Analog Life bunların içindeki verileri okumaz.</li>
        </ul>
      </>
    ),
  },
  {
    id: "s7",
    title: "7. Yedekleme",
    content: (
      <>
        <p>Android yedeklemesi açıksa uygulama verileri (notlar, daktilo metni, fotoğraf, alarm ve radyo ayarları) kendi Google hesabınıza yedeklenebilir veya yeni cihazınıza aktarılabilir. Bunu Android yapar; biz bu yedeklere erişemeyiz. Cihaz ayarlarınızdan yönetebilirsiniz.</p>
      </>
    ),
  },
  {
    id: "s8",
    title: "8. İzinler",
    content: (
      <>
        <ul>
          <li><strong>Bildirimler, alarmlar ve hatırlatıcılar, tam ekran bildirim:</strong> alarmın zamanında çalması, kilit ekranında görünmesi ve susturabilmeniz için.</li>
          <li><strong>İnternet ve ağ durumu:</strong> radyoyu çalmak ve bağlantı yoksa bildirmek için.</li>
          <li><strong>Ön plan hizmeti, uyanık tutma ve titreşim:</strong> alarm uygulama kapalıyken çalıp titresin, radyo ekran kapalıyken çalsın diye.</li>
          <li><strong>Açılışta çalışma:</strong> telefon yeniden başlayınca alarmı tekrar kurmak için.</li>
        </ul>
      </>
    ),
  },
  {
    id: "s9",
    title: "9. Saklama ve silme",
    content: (
      <>
        <p>Notları, daktilo metnini ve fotoğrafı uygulama içinden değiştirebilirsiniz. Cihazdaki tüm uygulama verilerini silmek için Android ayarlarından uygulamanın verilerini temizleyin veya uygulamayı kaldırın. Yedekleri Google yedekleme ayarlarınızdan yönetebilirsiniz.</p>
      </>
    ),
  },
  {
    id: "s10",
    title: "10. Çocuklar",
    content: (
      <>
        <p>Analog Life 25 yaş ve üzeri yetişkinlere yöneliktir; çocuklar için tasarlanmamıştır. Uygulama yaşınızı sormaz ve uygulama aracılığıyla çocuklardan veya yetişkinlerden kişisel bilgi toplamayız.</p>
      </>
    ),
  },
  {
    id: "s11",
    title: "11. Bu politikadaki değişiklikler",
    content: (
      <>
        <p>Uygulama bilgilerin işlenmesini etkileyecek biçimde değişirse bu sayfayı yeni tarihle güncelleriz.</p>
      </>
    ),
  },
  {
    id: "s12",
    title: "12. İletişim",
    content: (
      <>
        <p>Bu politikayla ilgili sorular: <a href="mailto:info@expoviafair.com">info@expoviafair.com</a> · VIAFA, <a href="https://expoviafair.com">expoviafair.com</a>.</p>
      </>
    ),
  },
];

export default function AnalogLifePrivacyPolicy() {
  return (
    <>
      <SEO
        title="Analog Life Privacy Policy | VIAFA"
        description="Privacy policy for Analog Life, a desk-themed Android home screen app. No account, ads or analytics."
        canonical="/analog-life/privacy"
      />
      <LegalPage
        eyebrow="VIAFA · ANALOG LIFE"
        title="Analog Life Privacy Policy"
        description="How the Analog Life Android app handles information."
        updatedLabel="Effective date"
        updatedDate="December 20, 2026"
        sections={sectionsEn}
      />
    </>
  );
}

export function AnalogLifePrivacyPolicyTr() {
  return (
    <div lang="tr">
      <SEO
        title="Analog Life Gizlilik Politikası | VIAFA"
        description="Android için masa temalı ana ekran uygulaması Analog Life gizlilik politikası. Hesap, reklam ve analiz yok."
        canonical="/analog-life/privacy/tr"
      />
      <LegalPage
        eyebrow="VIAFA · ANALOG LIFE"
        title="Analog Life Gizlilik Politikası"
        description="Analog Life Android uygulaması bilgileri nasıl işler."
        updatedLabel="Yürürlük tarihi"
        updatedDate="20 Aralık 2026"
        sections={sectionsTr}
      />
    </div>
  );
}
