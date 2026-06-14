import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Search,
  Download,
  Trash2,
  Mail,
  Phone,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Send,
  Reply,
} from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  New: "bg-blue-100 text-blue-800 border-none",
  Contacted: "bg-yellow-100 text-yellow-800 border-none",
  Closed: "bg-green-100 text-green-800 border-none",
};

const TYPE_COLORS: Record<string, string> = {
  Services: "bg-purple-100 text-purple-800",
  Training: "bg-orange-100 text-orange-800",
  Partnership: "bg-teal-100 text-teal-800",
  General: "bg-gray-100 text-gray-800",
};

export default function LeadsManagement() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "name">("newest");
  const [page, setPage] = useState(0);
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [replySubject, setReplySubject] = useState("");
  const [replyMessage, setReplyMessage] = useState("");
  const [sendingReply, setSendingReply] = useState(false);
  const PAGE_SIZE = 10;

  const fetchLeads = () => {
    setLoading(true);
    api.leads.list().then((data) => {
      setLeads(data);
      setLoading(false);
    });
  };

  useEffect(() => { fetchLeads(); }, []);

  const filtered = leads
    .filter((l) => {
      const matchesSearch =
        l.name.toLowerCase().includes(search.toLowerCase()) ||
        l.email.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || l.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "oldest") return new Date(a.date).getTime() - new Date(b.date).getTime();
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const handleStatusUpdate = async (id: string, status: string) => {
    await api.leads.update(id, { status });
    fetchLeads();
  };

  const handleSendReply = async () => {
    if (!replyMessage.trim()) return;
    setSendingReply(true);
    try {
      await api.leads.reply(selectedLead.id, {
        subject: replySubject || `Re: ${selectedLead.type} inquiry`,
        message: replyMessage,
      });
      setReplySubject("");
      setReplyMessage("");
      fetchLeads();
    } catch (err) {
      alert("Failed to send reply");
    } finally {
      setSendingReply(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this lead?")) return;
    await api.leads.delete(id);
    fetchLeads();
    setSelectedLead(null);
  };

  const exportCSV = () => {
    const header = "Name,Email,Type,Status,Date\n";
    const rows = leads
      .map((l) => `"${l.name}","${l.email}","${l.type}","${l.status}","${new Date(l.date).toLocaleDateString()}"`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "leads-export.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4 animate-fade-in-up">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Lead Management</CardTitle>
          <Button variant="outline" size="sm" onClick={exportCSV}>
            <Download className="h-4 w-4" /> Export CSV
          </Button>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-wrap gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(0); }}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(0); }}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Status</SelectItem>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="Contacted">Contacted</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as any)}>
              <SelectTrigger className="w-[140px]">
                <ArrowUpDown className="mr-1 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="name">By Name</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {loading ? (
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="w-[80px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginated.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                        No leads found
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginated.map((lead) => (
                      <TableRow
                        key={lead.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedLead(lead)}
                      >
                        <TableCell className="font-medium">{lead.name}</TableCell>
                        <TableCell>{lead.email}</TableCell>
                        <TableCell>
                          <Badge className={(TYPE_COLORS[lead.type] || "") + " border-none"}>
                            {lead.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={(STATUS_COLORS[lead.status] || "") + " border-none"}>
                            {lead.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(lead.date).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => { e.stopPropagation(); handleDelete(lead.id); }}
                          >
                            <Trash2 className="h-4 w-4 text-brand-danger" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>

              {totalPages > 1 && (
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Page {page + 1} of {totalPages}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page === 0}
                      onClick={() => setPage(page - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page >= totalPages - 1}
                      onClick={() => setPage(page + 1)}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={!!selectedLead}
        onOpenChange={(o) => {
          if (!o) { setSelectedLead(null); setReplySubject(""); setReplyMessage(""); }
        }}
      >
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedLead?.name}</DialogTitle>
            <DialogDescription>
              <div className="mt-2 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  {selectedLead?.email}
                </div>
                <div className="flex gap-2">
                  <Badge className={(TYPE_COLORS[selectedLead?.type] || "") + " border-none"}>
                    {selectedLead?.type}
                  </Badge>
                  <Badge className={(STATUS_COLORS[selectedLead?.status] || "") + " border-none"}>
                    {selectedLead?.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Received: {selectedLead?.date && new Date(selectedLead.date).toLocaleString()}
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <p className="mb-1 text-sm font-medium">Message</p>
              <p className="rounded-lg bg-muted p-3 text-sm text-muted-foreground">
                {selectedLead?.message || "No message provided"}
              </p>
            </div>

            {/* Status & Actions */}
            <div className="flex gap-2">
              {["New", "Contacted", "Closed"].map((s) => (
                <Button
                  key={s}
                  size="sm"
                  variant={selectedLead?.status === s ? "default" : "outline"}
                  onClick={() => handleStatusUpdate(selectedLead.id, s)}
                >
                  {s}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                asChild
                className="ml-auto"
              >
                <a href={`mailto:${selectedLead?.email}?subject=Re: ${encodeURIComponent(selectedLead?.type || '')} inquiry`}>
                  <Mail className="h-4 w-4" /> Reply in Gmail
                </a>
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => handleDelete(selectedLead.id)}
              >
                <Trash2 className="h-4 w-4" /> Delete
              </Button>
            </div>

            {/* Replies */}
            {selectedLead?.replies && JSON.parse(selectedLead.replies).length > 0 && (
              <div>
                <p className="mb-2 text-sm font-medium">Previous Replies</p>
                <div className="space-y-2">
                  {JSON.parse(selectedLead.replies).map((r: any) => (
                    <div key={r.id} className="rounded-lg border bg-muted/50 p-3">
                      <div className="mb-1 flex items-center justify-between">
                        <span className="text-sm font-medium">{r.subject || "No subject"}</span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(r.date).toLocaleString()}
                          {r.sent !== undefined && (
                            <span className={r.sent ? "ml-2 text-green-600" : "ml-2 text-amber-600"}>
                              ({r.sent ? "Sent" : "Not sent"})
                            </span>
                          )}
                        </span>
                      </div>
                      <p className="whitespace-pre-wrap text-sm text-muted-foreground">{r.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Compose Reply */}
            <div className="space-y-2 rounded-lg border p-4">
              <p className="text-sm font-medium">Compose Reply</p>
              <Input
                placeholder="Subject (optional)"
                value={replySubject}
                onChange={(e) => setReplySubject(e.target.value)}
              />
              <Textarea
                placeholder="Type your reply..."
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                className="min-h-[80px]"
              />
              <Button
                size="sm"
                onClick={handleSendReply}
                disabled={!replyMessage.trim() || sendingReply}
              >
                {sendingReply ? (
                  "Sending..."
                ) : (
                  <><Send className="h-4 w-4" /> Send Reply</>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
