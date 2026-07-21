import React, { useState } from "react";
import {
    Box,
    Typography,
    Card,
    CardContent,
    Grid,
    Chip,
    Button
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import AddIcon from "@mui/icons-material/Add";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const initialPipeline = {
    New: [
        {
            id: "1",
            company: "Star Hotels",
            amount: "₹5L",
            type: "Corporate",
            date: "Apr 01",
            owner: "Amit S."
        },
        {
            id: "2",
            company: "Royal Events",
            amount: "₹2.5L",
            type: "Event",
            date: "Mar 15",
            owner: "Amit S."
        }
    ],

    Assigned: [
        {
            id: "3",
            company: "Tech Corp",
            amount: "₹80K",
            type: "Daily",
            date: "Mar 20",
            owner: "Neha R."
        }
    ],

    Purchased: [
        {
            id: "4",
            company: "Metro Foods",
            amount: "₹45K",
            type: "Daily",
            date: "Mar 18",
            owner: "Neha R."
        }
    ],

    "Quotation Sent": [
        {
            id: "5",
            company: "Green Gardens",
            amount: "₹1.5L",
            type: "Event",
            date: "Mar 25",
            owner: "Amit S."
        }
    ],

    Negotiation: [],

    Approved: [
        {
            id: "6",
            company: "Priya Sharma",
            amount: "₹80K",
            type: "Daily",
            date: "Mar 30",
            owner: "Neha R."
        }
    ],

    Lost: [
        {
            id: "7",
            company: "City Caterers",
            amount: "₹60K",
            type: "Birthday",
            date: "Mar 10",
            owner: "Rohit"
        }
    ]
};

export default function Pipeline() {
    const [pipeline, setPipeline] = useState(initialPipeline);

    const getTotal = (deals) => {
        return deals.length;
    };

    const onDragEnd = (result) => {
        if (!result.destination) return;

        const sourceCol = result.source.droppableId;
        const destCol = result.destination.droppableId;

        const sourceItems = [...pipeline[sourceCol]];
        const destItems = [...pipeline[destCol]];

        const [removed] = sourceItems.splice(result.source.index, 1);

        if (sourceCol === destCol) {
            sourceItems.splice(result.destination.index, 0, removed);

            setPipeline({
                ...pipeline,
                [sourceCol]: sourceItems
            });
        } else {
            destItems.splice(result.destination.index, 0, removed);

            setPipeline({
                ...pipeline,
                [sourceCol]: sourceItems,
                [destCol]: destItems
            });
        }
    };

    const stages = Object.keys(pipeline);

    return (
        <Box p={1} minHeight="100vh">

            {/* HEADER */}

            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={1}
            >

                {/* <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            borderRadius: "8px",
            background: "#2563eb"
          }}
        >
          Add Deal
        </Button> */}
            </Box>

            <DragDropContext onDragEnd={onDragEnd}>
                <Grid container spacing={1}>

                    {stages.map((stage) => (
                        <Grid item xs={12} sm={6} md={0} lg={2} key={stage}>

                            <Droppable droppableId={stage}>
                                {(provided) => (
                                    <Box
                                        ref={provided.innerRef}
                                        {...provided.droppableProps}
                                        sx={{

                                            borderRadius: "12px",
                                            p: 0,
                                            minHeight: "300px",

                                        }}
                                    >

                                        {/* COLUMN HEADER */}

                                        <Box
                                            display="flex"
                                            justifyContent="space-between"
                                            mb={2}
                                            alignItems="center"
                                        >
                                            <Typography fontWeight={600}>
                                                {stage}
                                            </Typography>

                                            <Chip
                                                label={getTotal(pipeline[stage])}
                                                size="small"
                                            />
                                        </Box>

                                        {pipeline[stage].length === 0 && (
                                            <Box
                                                sx={{
                                                    border: "1px dashed #d98429",
                                                    borderRadius: "8px",
                                                    p: 2,
                                                    textAlign: "center",
                                                    color: "#9ca3af"
                                                }}
                                            >
                                                No deals
                                            </Box>
                                        )}

                                        {pipeline[stage].map((deal, index) => (
                                            <Draggable
                                                key={deal.id}
                                                draggableId={deal.id}
                                                index={index}
                                            >
                                                {(provided) => (
                                                    <Card
                                                        ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        sx={{
                                                            mb: 2,
                                                            borderRadius: "0px",
                                                            border: "1px dashed #f76707",
                                                            boxShadow:
                                                                "0 2px 6px rgba(0,0,0,0.08)"
                                                        }}
                                                    >
                                                        <CardContent>

                                                            <Typography fontWeight={600}>
                                                                {deal.company}
                                                            </Typography>

                                                            <Typography
                                                                sx={{
                                                                    color: "#f76707",
                                                                    fontWeight: 700,
                                                                    fontSize: "20px",
                                                                    mt: 1
                                                                }}
                                                            >
                                                                {deal.amount}
                                                            </Typography>

                                                            <Box
                                                                display="flex"
                                                                justifyContent="space-between"
                                                                mt={1}
                                                                fontSize="14px"
                                                                color="gray"
                                                            >
                                                                <span>{deal.type}</span>
                                                                <span>{deal.date}</span>
                                                            </Box>

                                                            <Box
                                                                display="flex"
                                                                alignItems="center"
                                                                gap={1}
                                                                mt={1}
                                                                color="gray"
                                                                fontSize="14px"
                                                            >
                                                                <PersonIcon
                                                                    sx={{ fontSize: 18 }}
                                                                />
                                                                {deal.owner}
                                                            </Box>

                                                        </CardContent>
                                                    </Card>
                                                )}
                                            </Draggable>
                                        ))}

                                        {provided.placeholder}

                                    </Box>
                                )}
                            </Droppable>

                        </Grid>
                    ))}

                </Grid>
            </DragDropContext>
        </Box>
    );
}