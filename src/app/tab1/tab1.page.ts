import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { UtilityService } from 'src/services/utility.service';
import { ApiService } from 'src/services/api.service';
import { global } from 'src/config/global';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  constructor(
    private alertController: AlertController,
    private apiService: ApiService,
    public utility: UtilityService
  ) {}

  ionViewWillEnter(){
    this.getData();
  }

  list: any;
  isActionSheetOpen = false;
  id = '';

  public actionSheetButtons = [
    {
      text: 'Unduh',
      data: {
        action: 'download'
      }
    },
    {
      text: 'Hapus',
      role: 'destructive',
      data: {
        action: 'delete'
      },  
    },
    {
      text: 'Batal',
      role: 'cancel',
      data: {
        action: 'cancel'
      }
    }
  ]

  setOpen(isOpen: boolean, id: string){
    this.id = id;
    this.isActionSheetOpen = isOpen;
  }

   async onDismissActionSheet(event: any){
    this.isActionSheetOpen = false;
    if(event.detail.data){
      switch(event.detail.data.action){
        case 'delete':
          await this.confirmDelete(this.id);
          this.id = '';
          break;
        case 'download':
          await this.downloadFile(this.id);
          this.id = '';
          break;
        default:
          
      }
    } 
  }

  async confirmDelete(id: string = '', all = false){
    const alert = await this.alertController.create({
      header:'Konfirmasi',
      message: all ? 'Apakah kamu yakin ingin menghapus semua data?' : 'Apakah kamu yakin ingin menghapus data ini?',
      buttons: [
        {
          text: 'Batal',
          role: 'cancel'
        },
        {
          text: 'Hapus',
          role: 'destructive',
          handler: () => {
            if(all){
              this.deleteAllData();
            }else{
              this.deleteData(id);
            }
          }
        }
      ]
    });

    await alert.present();
  }

  async getData(event: any = null){
    this.utility.showLoader(true);
    this.list = null;

    await this.apiService.getData().subscribe(async res => {
      this.utility.dismissLoader();
      if(event){
        event.target.complete()
      }
      if(res.status == 200){
        this.list = res.data;
      }else{
        this.utility.showToast('top', 'Oops.. ' + res.message);
      }
    }, err => {
      this.utility.dismissLoader();
       if(event){
        event.target.complete()
      }
      if(err !== 'No internet connection') {
        this.utility.showToast('top', 'Oops.. ' + err.error.message);
      }
    });
  }

  downloadFile(id: string){
    const url = global.url_api + `file/download.php?id=${id}`;
    window.open(url, '_blank');
  }

  downloadAll() {
    window.open(
      global.url_api + `file/download_all.php`,
      '_blank'
    );
  }

  async deleteData(id: string){
    this.utility.showLoader(true);

    const body = {
      id
    }

    await this.apiService.deleteData(body).subscribe(async res => {
      this.utility.dismissLoader();
      if(res.status == 200){
        this.getData();
      }else{
        this.utility.showToast('top', 'Oops.. ' + res.message);
      }
    }, err => {
      this.utility.dismissLoader();
      if(err !== 'No internet connection') {
        this.utility.showToast('top', 'Oops.. ' + err.error.message);
      }
    });
  }

  async deleteAllData(){
    this.utility.showLoader(true);
    await this.apiService.deleteAllData().subscribe(async res => {
      this.utility.dismissLoader();
      if(res.status == 200){
        this.getData();
      }else{
        this.utility.showToast('top', 'Oops.. ' + res.message);
      }
    }, err => {
      this.utility.dismissLoader();
      if(err !== 'No internet connection') {
        this.utility.showToast('top', 'Oops.. ' + err.error.message);
      }
    });
  }


}
