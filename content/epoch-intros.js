// First encounters for the six generational stories. The follow-ups keep the same outcome flags.
const intros = {
  epoch_dragon_famine: {
    lead:[
      'Dưới chân núi, một người mang túi giống cháy đen đặt cạnh kho của bạn. Nước đã đổi dòng. Làng họ không còn giống để gieo vụ tới.',
      'Người giữ bến mang một thanh đo nước và một túi thóc rỗng lên núi. Họ xin bạn chỉ kho nào có thể mở trước mùa gieo.',
      'Một đoàn làng đợi ở mép hang với hai quả cân. Họ muốn biết phải đem bao nhiêu lúa trả lại nếu được cứu qua mùa hạn.',
    ],
    options:[
      ['Mở kho giống dưới núi','Bạn giao người coi kho phần lúa còn nảy mầm. Hai làng đong theo số ruộng cần gieo.','Lối vào kho sạt xuống trước khi phần cuối kịp đi. Bạn giữ lại danh sách những nhà chưa nhận được.','Mở kho giống dưới núi'],
      ['Cho vay giống dưới một lời thề cống nạp','Người giữ bến khắc kỳ trả lên thẻ gỗ và gửi bản sao về làng.','Người nhận đánh rơi hòm thẻ trong lúc tranh cãi. Một phần kho mất cùng chứng từ.','Cho vay giống theo thẻ cống nạp'],
      ['Để hai làng tự dùng phần dự trữ','Bạn chỉ cho họ một nơi khô để tự mở kho và chia phần.','', 'Để hai làng tự giữ kho lúa'],
    ],
  },
  epoch_dragon_frontier: {
    lead:[
      'Dòng sông đổi bờ, để cột mốc cũ nằm hẳn trong một làng. Hai người giữ bến mang đá lên hang và chỉ vào hai vết nước khác nhau.',
      'Có người tháo tấm bia khắc dấu rồng khỏi lối xuống nước. Cả hai bờ đều muốn bạn chỉ nơi được đặt lại.',
      'Một đoàn xe dừng ở mép sông vì bến cũ chỉ nhận người một bờ. Người giữ xe lên xin bạn đọc lại giới hạn trong giao ước.',
    ],
    options:[
      ['Hẹn hai làng cùng đặt mốc mới','Bạn khuất cánh cho họ nhìn được hết bờ đất. Cả hai giữ một bản số đo mới.','Bờ đất lở trong lúc đo. Hai làng mang về các số đo chưa thể dùng chung.','Đặt mốc mới trên bến sông'],
      ['Dùng dấu rồng đặt một mốc buộc hai bờ tuân theo','Cả hai phía nhận chung một tấm bia, nhưng cất lời thề theo hai cách khác nhau.','Tấm bia vỡ khi dòng nước dâng, và những người đứng chờ tản đi.','Buộc hai bờ nhận dấu rồng'],
      ['Để người ven sông tự chọn mốc','Bạn hẹn chỉ quay lại khi cả hai phía cùng gọi.','', 'Trao việc đặt bến cho người ven sông'],
    ],
  },
  epoch_vampire_famine: {
    lead:[
      'Chuông tối vừa dứt thì người coi phố đem tới một chiếc cân bánh. Lò bánh cuối cùng đã nguội, nhưng sổ huyết khế vẫn tới ngày lấy phần.',
      'Một giỏ bánh rỗng được đặt ngoài cửa dinh. Bên quai buộc tờ kê những nhà đã dùng hết phần ngũ cốc.',
      'Người coi kho đêm xin gặp bạn sau khi chợ đóng. Những người còn mua được bánh đều có tên trong một sổ khác mà họ mang theo.',
    ],
    options:[
      ['Mở kho bánh cho người coi chợ','Chiếc cân được đem ra phố. Người xin bánh tự nói số người đang chờ tại nhà.','Kho cũ không còn đủ lương như bản ghi. Nhiều người xếp hàng về tay không.','Mở kho lương ở khu phố'],
      ['Gia hạn khẩu phần bằng một huyết khế mới','Người coi dinh phát phần trước, còn ngày trả được ghi dưới từng họ.','Người phát phần lẫn hai sổ. Trong cơn hỗn loạn, kho bị tranh giành.','Đổi phần bánh lấy huyết khế'],
      ['Để khu phố tự tổ chức lò bánh chung','Bạn giao chìa lò và để những người thợ tự chọn ca.','', 'Để khu phố tự giữ lò bánh'],
    ],
  },
  epoch_vampire_frontier: {
    lead:[
      'Hai dòng họ cùng gửi chìa một con ngõ tới dinh bạn. Sau hồi chuông tối, mỗi phía vẫn khóa đầu ngõ của phía mình.',
      'Một người có hai họ xin qua cổng về nhà. Người gác đưa về hai bản huyết khế, mỗi bản ghi một ranh giới khác màu mực.',
      'Cả hai phố lấy nước từ cùng một giếng. Một nhà vừa chuyển tới bị từ chối vì vạch huyết khế nằm ngang lối chờ.',
    ],
    options:[
      ['Mời hai họ đo lại quyền qua ngõ','Hai họ ký bản đo trong lúc những người đi lấy nước còn đứng nhìn.','Một trong hai dấu niêm bị rút trước khi công bố. Cánh cửa vẫn đóng khi chuông tắt.','Đặt quyền qua ngõ cho hai họ'],
      ['Buộc cả hai ký chung một huyết khế','Hai dấu cũ nhập cùng bản sổ, nhưng từng nhà còn giữ cách hiểu của mình.','Vết niêm đen nứt. Cả hai họ cất chìa trước khi người gác về.','Buộc hai họ dùng cùng huyết khế'],
      ['Để các nhà tự thỏa thuận lối qua đêm','Bạn giao lại cả hai chìa cho người trông ngõ.','', 'Để người trong phố tự mở lối'],
    ],
  },
  epoch_high_demon_famine: {
    lead:[
      'Một tầng Vực Thẳm tắt lò cùng lúc. Người trực đem đến phiến sáp có dấu kho ma tinh, hỏi có thể cấp phần cho xưởng đã ngừng cháy hay không.',
      'Hậu cần mang đến một hòm ma tinh rỗng. Các xưởng đã đóng cửa vẫn còn người trực; họ xin phần để qua mùa cạn.',
      'Bạn nghe báo số lò còn sáng qua từng tầng. Người giữ niêm đặt sổ dự trữ trước mặt bạn, chừa một chỗ cho quyết định đầu tiên.',
    ],
    options:[
      ['Rút ma tinh trong kho dự trữ cấp lại cho các lò','Người trực mang mẻ đầu đến đúng xưởng đã tắt lâu nhất.','Niêm kho kẹt lâu hơn dự tính. Người coi lò để lại sổ các xưởng chưa nhận.','Cấp ma tinh từ kho dự trữ'],
      ['Buộc thợ lò nhận một ấn nợ mới','Các lò đỏ lại, còn phiến sáp mang thêm dấu của từng xưởng.','Phiến sáp đứt khi các chủ lò tranh lượt. Hòm dự trữ phải khóa lại.','Đóng ấn nợ cho các lò'],
      ['Để người trông lò tự đổi phần còn lại','Bạn để nguyên quyền mở những kho nhỏ cho người trực.','', 'Trao việc dự trữ cho các xưởng'],
    ],
  },
  epoch_high_demon_frontier: {
    lead:[
      'Hai nhà ở tầng đá mới gặp nhau ngay cùng một cửa. Họ mang hai nửa dấu tới và chỉ vào một đường ranh từ thời chưa có cửa ở đó.',
      'Một vách ngăn lún xuống, để lối xuống tầng dưới thông qua hai kho. Các người giữ chốt hỏi phiên gác thuộc về ai.',
      'Hai dấu bảo hộ in lên cùng một cánh cửa. Người đưa hàng phải quay về vì mỗi chốt chỉ nhận đúng một dấu.',
    ],
    options:[
      ['Đo lại lối và mời hai nhà giữ chốt cùng nhau','Người hai phía thử chuông báo trước khi đóng dấu chung.','Cửa sập xuống khi các bên còn đo. Hai nhà phải chia việc kê lại khung.','Đặt mốc chung ở tầng đá'],
      ['Dùng chân danh buộc cả hai chốt nhận một ranh','Chốt mở được bằng một câu đọc, nhưng mỗi phía giữ một dòng của bản cũ.','Chân danh dội lại từ vách. Họ đóng cửa cho đến khi hiểu mình đã đọc sai chỗ nào.','Buộc chốt nhận cùng một chân danh'],
      ['Để các nhóm trực tự đặt ranh','Bạn giữ bản đo, để họ tự chọn người mở cửa cho mỗi ca.','', 'Để các nhóm trực tự đặt ranh'],
    ],
  },
};

function apply(event) {
  const entry = intros[event.id];
  if (!entry) return;
  event.text = entry.lead[0];
  event.variants = entry.lead;
  entry.options.forEach(([label, text, fail, moment], index) => {
    const choice = event.choices[index];
    choice.label = label;
    if (choice.check) {
      choice.success.text = text;
      choice.fail.text = fail;
      choice.success.moment = moment;
      choice.fail.moment = 'Dở dang: ' + moment;
    } else {
      choice.text = text;
      choice.moment = moment;
    }
  });
}

module.exports = {apply};
